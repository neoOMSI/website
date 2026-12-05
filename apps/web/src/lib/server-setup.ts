import { serverFileUrl, type ServerChannel, type ServerManifest } from "./server-downloads";

const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";

export function linuxServerSetup(channel: ServerChannel, platform: string, manifest: ServerManifest): string {
  const downloads = manifest.files.map(({ name, size, sha256 }) => {
    if (!sha256 || !/^[a-f0-9]{64}$/i.test(sha256)) {
      throw new Error("Missing Atlas server checksum");
    }
    const source = size === 0 ? "" : serverFileUrl(channel, platform, manifest.version, name);
    return `download ${quote(name)} ${quote(source)} ${quote(sha256.toLowerCase())}`;
  });
  return [
    "#!/bin/sh",
    "set -eu",
    'destination="${1:-./neoOMSI-server}"',
    'if [ -e "$destination" ] || [ -L "$destination" ]; then',
    '  printf "Destination already exists: %s\\n" "$destination" >&2',
    "  exit 1",
    "fi",
    'stage=$(mktemp -d -- "$destination.tmp.XXXXXXXX")',
    `trap 'rm -rf -- "$stage"' EXIT`,
    "trap 'exit 1' HUP INT TERM",
    "download() {",
    '  file="$stage/$1"',
    '  mkdir -p -- "$(dirname -- "$file")"',
    '  if [ -n "$2" ]; then',
    '    printf "Downloading %s\\n" "$1"',
    '    curl --fail --silent --show-error --proto "=https" --proto-redir "=https" --location --retry 2 --output "$file" -- "$2"',
    "  else",
    '    : > "$file"',
    "  fi",
    '  actual=$(sha256sum < "$file")',
    '  if [ "${actual%% *}" != "$3" ]; then',
    '    printf "Checksum failed: %s\\n" "$1" >&2',
    "    exit 1",
    "  fi",
    "}",
    ...downloads,
    'chmod +x -- "$stage/neoomsi" "$stage/start.sh"',
    'mv -T -n -- "$stage" "$destination"',
    'if [ -d "$stage" ]; then',
    '  printf "Destination already exists: %s\\n" "$destination" >&2',
    "  exit 1",
    "fi",
    'printf "Server files saved to %s\\n" "$destination"',
    "",
  ].join("\n");
}
