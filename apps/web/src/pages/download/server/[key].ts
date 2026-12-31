import type { APIRoute } from "astro";
import { makeZip, predictLength } from "client-zip";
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
    const { files, timestamp, version: buildVersion } = manifest;
    const storedFiles = files.filter(({ size }) => size > 0).map(({ name }) => name);
    if (!(await serverFilesAvailable(channel, platform, manifest, storedFiles))) {
      return respondHeadOrGet(request, "This server package is incomplete on Atlas.", { status: 404 });
    }
    if (platform.startsWith("server_linux_")) {
      const script = linuxServerSetup(channel, platform, manifest);
      return respondHeadOrGet(request, script, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Content-Disposition": `attachment; filename="neoOMSI-${buildVersion}-${key}.sh"`,
          "Content-Length": new TextEncoder().encode(script).length.toString(),
          "Cache-Control": "public, max-age=60",
        },
      });
    }
    const fileUrl = (name: string) => serverFileUrl(channel, platform, buildVersion, name);
    async function* inputs() {
      for (const file of files) {
        const entry = {
          ...file,
          lastModified: timestamp,
          mode: 0o644,
        };
        if (file.size === 0) {
          yield { ...entry, input: new Uint8Array() };
          continue;
        }
        const response = await fetch(fileUrl(file.name));
        if (!response.ok || !response.body) {
          await response.body?.cancel();
          throw new Error(`Could not download ${file.name} from Atlas`);
        }
        yield { ...entry, input: response.body };
      }
    }
    const body = request.method === "HEAD" ? null : makeZip(inputs());
    return respondHeadOrGet(request, body, {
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
