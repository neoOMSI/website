import type { APIRoute } from "astro";
import { makeZip, predictLength } from "client-zip";
import { ATLAS_ORIGIN } from "../../../lib/atlas";
import {
  methodNotAllowed,
  respondHeadOrGet,
} from "../../../lib/http";
import {
  fetchServerManifest,
  SERVER_CHANNELS,
  SERVER_PLATFORMS,
  validServerVersion,
} from "../../../lib/server-downloads";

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
    const { files, timestamp } = manifest;
    const base = `${ATLAS_ORIGIN}/${channel.branch}/${encodeURIComponent(manifest.version)}/${platform}/download`;
    async function* inputs() {
      for (const file of files) {
        const entry = {
          ...file,
          lastModified: timestamp,
          mode: /^(neoomsi|start\.sh)$/i.test(file.name) ? 0o755 : 0o644,
        };
        if (file.size === 0) {
          yield { ...entry, input: new Uint8Array() };
          continue;
        }
        const path = file.name.split("/").map(encodeURIComponent).join("/");
        const response = await fetch(`${base}/${path}`, { signal: request.signal });
        if (!response.ok || !response.body) {
          await response.body?.cancel();
          throw new Error(`Could not download ${file.name} from Atlas`);
        }
        yield { ...entry, input: response.body };
      }
    }
    return respondHeadOrGet(request, request.method === "HEAD" ? null : makeZip(inputs()), {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="neoOMSI-${manifest.version}-${key}.zip"`,
        "Content-Length": predictLength(files).toString(),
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
