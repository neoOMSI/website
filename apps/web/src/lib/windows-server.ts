import { downloadZip, predictLength } from "client-zip";
import type { ServerManifest } from "./server-downloads";

export async function windowsServerZip(endpoint: URL, progress: (percent: number) => void) {
  const source = new URL(endpoint);
  source.searchParams.set("manifest", "1");
  const response = await fetch(source);
  if (!response.ok) throw new Error("Server build unavailable");
  const { version, files, timestamp }: ServerManifest = await response.json();
  if (version !== endpoint.searchParams.get("version")) throw new Error("Server version changed");
  const total = files.reduce((sum, file) => sum + file.size, 0);
  let received = 0;
  async function* entries() {
    for (const { name, size, sha256 } of files) {
      const bytes = new Uint8Array(size);
      if (size) {
        const url = new URL(endpoint);
        url.searchParams.set("file", name);
        const file = await fetch(url);
        if (file.status !== 200 || !file.body) throw new Error("Server file unavailable");
        const reader = file.body.getReader();
        let position = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (position + value.length > size) {
            await reader.cancel();
            throw new Error("Unexpected server file size");
          }
          bytes.set(value, position);
          position += value.length;
          received += value.length;
          progress(Math.floor(received * 100 / total));
        }
        if (position !== size) throw new Error("Incomplete server file");
      }
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      const hash = Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join("");
      if (hash !== sha256?.toLowerCase()) throw new Error("Server file checksum mismatch");
      yield { name, input: new Blob([bytes]), lastModified: timestamp, mode: 0o644 };
    }
  }
  const archive = await downloadZip(entries()).blob();
  if (BigInt(archive.size) !== predictLength(files)) throw new Error("Incomplete ZIP");
  return archive;
}
