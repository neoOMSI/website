import { mkdir, readFile, writeFile } from "node:fs/promises";
import { releaseNotes, releases, version } from "../src/lib/github.ts";

interface Version {
  version: string;
  tag: string;
  channel: "stable" | "rc" | "nightly" | "prerelease";
  published_at: string;
}

const directory = new URL("../public/releases/", import.meta.url);
const versionsFile = new URL("versions.json", directory);
const changelogFile = new URL("changelog.json", directory);

async function readJson<T>(file: URL, initial: T): Promise<T> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return initial;
    throw error;
  }
}

const [published, archivedVersions, changelog] = await Promise.all([
  releases(),
  readJson<Version[]>(versionsFile, []),
  readJson<Record<string, string>>(changelogFile, {}),
]);

const versions = new Map(archivedVersions.map((entry) => [entry.version, entry]));
for (const release of published) {
  const id = version(release);
  let channel: Version["channel"] = "stable";
  if (release.prerelease) {
    const label = id.match(/^[^-]+-(rc|nightly)(?:[.-]|$)/)?.[1];
    channel = label === "rc" || label === "nightly" ? label : "prerelease";
  }
  versions.set(id, {
    version: id,
    tag: release.tag_name,
    channel,
    published_at: release.published_at,
  });
  changelog[id] = releaseNotes(release);
}

const ordered = [...versions.values()].sort(
  (a, b) => Date.parse(b.published_at) - Date.parse(a.published_at),
);
const notes = Object.fromEntries(
  ordered.map(({ version: id }) => [id, changelog[id] ?? ""]),
);
await mkdir(directory, { recursive: true });
await writeFile(versionsFile, JSON.stringify(ordered, null, 2) + "\n");
await writeFile(changelogFile, JSON.stringify(notes, null, 2) + "\n");
console.log(`Exported ${ordered.length} game releases to public/releases/`);
