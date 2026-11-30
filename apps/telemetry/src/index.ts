import { validReport } from "@neoomsi/telemetry-schema";

interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

export interface Env {
  REPORTS: D1Database;
  RATE_LIMITER: RateLimit;
}

const MAX_BODY_BYTES = 32 * 1024;
const RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };

function reply(status: number, message: string): Response {
  return new Response(JSON.stringify({ error: message }), { status, headers: JSON_HEADERS });
}

async function readBoundedBody(stream: ReadableStream<Uint8Array>, maxBytes: number): Promise<string | null> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const bodyBytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bodyBytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bodyBytes);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST" || new URL(request.url).pathname !== "/v1/report") {
      return reply(404, "not found");
    }
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return reply(415, "expected JSON");
    }

    const length = Number(request.headers.get("content-length") ?? 0);
    if (length > MAX_BODY_BYTES) return reply(413, "report too large");

    const ip = request.headers.get("CF-Connecting-IP");
    if (!ip) return reply(400, "missing client address");

    const { success } = await env.RATE_LIMITER.limit({ key: ip });
    if (!success) return reply(429, "rate limited");

    if (!request.body) return reply(400, "missing body");

    const body = await readBoundedBody(request.body, MAX_BODY_BYTES);
    if (body === null) return reply(413, "report too large");

    let report: unknown;
    try {
      report = JSON.parse(body);
    } catch {
      return reply(400, "invalid JSON");
    }
    if (!validReport(report)) return reply(400, "invalid report");

    await env.REPORTS.prepare("INSERT INTO reports (created_at, game_version, report_json) VALUES (?, ?, ?)")
      .bind(new Date().toISOString(), report.game_version, JSON.stringify(report))
      .run();

    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  },

  async scheduled(_event: ScheduledController, env: Env): Promise<void> {
    await env.REPORTS.prepare("DELETE FROM reports WHERE created_at < ?")
      .bind(new Date(Date.now() - RETENTION_MS).toISOString())
      .run();
  },
} satisfies ExportedHandler<Env>;
