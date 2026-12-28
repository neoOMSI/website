import type { APIRoute } from "astro";
import { url } from "../../../lib/routes";
import {
  methodNotAllowed,
  respondHeadOrGet,
} from "../../../lib/http";
import {
  fetchServerManifest,
  serverFilesAvailable,
  serverFileUrl,
  SERVER_CHANNELS,
  SERVER_PLATFORMS,
  validServerVersion,
} from "../../../lib/server-downloads";
import { linuxServerSetup } from "../../../lib/server-setup";

export const prerender = false;

const handleServer: APIRoute = async ({ params, request }) => {
  const key = params.key ?? "";
  const platform = SERVER_PLATFORMS.get(key);
  if (!platform) {
    return respondHeadOrGet(request, "Unknown server platform.", {
      status: 404,
    });
  }

  const query = new URL(request.url).searchParams;
  const channel = SERVER_CHANNELS.find(({ id }) => id === (query.get("channel") ?? "stable"));
  const version = query.get("version");
  if (!channel || (version !== null && !validServerVersion(version))) {
    return respondHeadOrGet(request, "Unknown server channel or version.", { status: 404 });
  }

  try {
    const manifest = await fetchServerManifest(channel, platform, version ?? "latest");
    if (!manifest) {
      return respondHeadOrGet(request, "No server build for this channel and platform.", { status: 404 });
    }
    const { files, version: buildVersion } = manifest;
    if (platform.startsWith("server_win_")) {
      // Each file gets its own unmodified stream. Building a whole ZIP inside
      // a Worker could exhaust its CPU budget after it had sent HTTP 200.
      const name = query.get("file");
      if (name !== null) {
        const file = files.find((f) => f.name === name);
        if (!version || !file || !file.size) {
          return respondHeadOrGet(request, "Unknown server file.", { status: 404 });
        }
        const upstream = await fetch(serverFileUrl(channel, platform, version, file.name), {
          method: request.method,
          headers: { "Accept-Encoding": "identity" },
          signal: request.signal,
        });
        const size = upstream.headers.get("Content-Length");
        if (upstream.status !== 200 || (request.method !== "HEAD" && !upstream.body) ||
            (size !== null && !upstream.headers.has("Content-Encoding") && Number(size) !== file.size)) {
          await upstream.body?.cancel();
          return respondHeadOrGet(request, "Could not retrieve the server file.", {
            status: upstream.status === 404 ? 404 : 502,
          });
        }
        return respondHeadOrGet(request, upstream.body, {
          headers: {
            "Content-Type": "application/octet-stream",
            "X-Content-Type-Options": "nosniff",
            "Content-Disposition": "attachment",
            "Cache-Control": "no-store",
          },
        });
      }
      if (!files.every((file) => /^[a-f0-9]{64}$/i.test(file.sha256 ?? ""))) {
        throw new Error("Missing Atlas server checksum");
      }
      if (query.has("manifest")) {
        return respondHeadOrGet(request, JSON.stringify({
          version: buildVersion, timestamp: manifest.timestamp, files,
        }), {
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }
      const target = new URL(url("/download/server/"), request.url);
      target.search = new URLSearchParams({ key, channel: channel.id, version: buildVersion }).toString();
      return Response.redirect(target, 302);
    }
    const storedFiles = files.filter(({ size }) => size > 0).map(({ name }) => name);
    if (!(await serverFilesAvailable(channel, platform, manifest, storedFiles))) {
      return respondHeadOrGet(request, "This server package is incomplete on Atlas.", { status: 404 });
    }
    const script = linuxServerSetup(channel, platform, manifest);
    return respondHeadOrGet(request, script, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="neoOMSI-${buildVersion}-${key}.sh"`,
        "Content-Length": new TextEncoder().encode(script).length.toString(),
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch {
    return respondHeadOrGet(request, "Server downloads are temporarily unavailable.", {
      status: 503,
      headers: { "Retry-After": "60" },
    });
  }
};

export const GET = handleServer;
export const HEAD = handleServer;

export const ALL: APIRoute = ({ params }) => {
  if (!SERVER_PLATFORMS.has(params.key ?? "")) {
    return new Response("Unknown server platform.", { status: 404 });
  }
  return methodNotAllowed();
};
