import { createHash } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { windowsServerZip } from "../src/lib/windows-server";
import { GET } from "../src/pages/download/server/[key]";

const key = "server-windows-x64";
const endpoint = new URL("https://neoomsi.com/download/server/" + key + "/?channel=nightly&version=0.5.0%2B4");
const url = (params: string) => new URL(endpoint.href + params);
const request = (input: URL) => GET({ params: { key }, request: new Request(input) } as never);
const files = [
  ["neoomsi.exe", "MZ" + "b".repeat(100_000)],
  ["start.cmd", "start"],
  [".neocontent", ""],
  ["LICENSES/third party.txt", "test"],
];
const manifest = {
  version: "0.5.0+4",
  timestamp: "2026-12-21T06:00:00Z",
  files: files.map(([name, bytes]) => ({
    name, size: bytes.length, sha256: createHash("sha256").update(bytes).digest("hex"),
  })),
};

afterEach(() => vi.unstubAllGlobals());

describe("Windows server download", () => {
  it("pins the version, limits file requests to the manifest and rejects incorrect lengths", async () => {
    const fetchMock = vi.fn(async (target: string) =>
      target.includes("/download/") ? new Response("bad", { headers: { "Content-Length": "3" } }) :
      Response.json(manifest));
    vi.stubGlobal("fetch", fetchMock);
    const redirect = await request(endpoint);
    expect(redirect.headers.get("location")).toBe("https://neoomsi.com/download/server/?key=server-windows-x64&channel=nightly&version=0.5.0%2B4");
    expect(await (await request(url("&manifest=1"))).json()).toEqual(manifest);
    expect((await request(url("&file=..%2Foutside"))).status).toBe(404);
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect((await request(url("&file=neoomsi.exe"))).status).toBe(502);
    expect(fetchMock.mock.calls[4][0]).toContain("/nightly/0.5.0%2B4/server_win_x64/download/neoomsi.exe");
  });

  it("returns a complete archive including the empty marker and nested files", async () => {
    vi.stubGlobal("fetch", vi.fn(async (source: URL) => {
      if (source.searchParams.has("manifest")) return Response.json(manifest);
      const file = files.find(([name]) => name === source.searchParams.get("file"));
      expect(file?.[1]).toBeTruthy();
      return new Response(file![1]);
    }));
    const progress = vi.fn();
    const archive = await windowsServerZip(endpoint, progress);
    const bytes = new DataView(await archive.arrayBuffer());
    const end = bytes.byteLength - 22;
    expect(bytes.getUint32(end, true)).toBe(0x06054b50);
    expect(bytes.getUint16(end + 10, true)).toBe(files.length);
    expect(progress).toHaveBeenLastCalledWith(100);
  });

  it.each([
    ["short", "Incomplete server file"],
    ["X".repeat(files[0][1].length), "Server file checksum mismatch"],
  ])("does not offer a corrupt ZIP on a failed transfer (%#)", async (data, error) => {
    vi.stubGlobal("fetch", vi.fn(async (source: URL) =>
      source.searchParams.has("manifest") ? Response.json(manifest) : new Response(data)));
    await expect(windowsServerZip(endpoint, vi.fn())).rejects.toThrow(error);
  });
});
