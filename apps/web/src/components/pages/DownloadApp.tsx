import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { PLATFORMS, SERVERS, type Build } from "@neoomsi/brand";
import Icon from "../Icon";
import PlatformIcon from "../PlatformIcon";
import { megabytes } from "../../lib/github";
import { isAbortError } from "../../lib/http";
import { detectInstaller, installerPath } from "../../lib/installer";
import { detectVisitorDesktopFamily } from "../../lib/platform";
import { docPath, url } from "../../lib/routes";
import { serverDownloadPath, type ServerRelease } from "../../lib/server-downloads";

interface DownloadFile {
  href: string;
  size?: number;
}

function installerNote(build: Build): string {
  if (build.key === "macos-arm64") return "M1 or newer, macOS 11+";
  if (build.key === "macos-x64") return "Mac with Metal, macOS 11+";
  return build.note;
}

function installerErrorMessage(code: string | null): string | undefined {
  if (code === "404") return "Atlas couldn’t find this installer (HTTP 404).";
  if (code && /^[45][0-9]{2}$/.test(code)) {
    return `Atlas couldn’t serve this installer (HTTP ${code}).`;
  }
  if (code === "timeout") return "Atlas took too long to respond.";
  if (code === "invalid") return "Atlas didn’t return a valid installer download.";
  if (code === "unavailable") return "The installer could not be retrieved from Atlas.";
}

function groupByFamily(builds: Build[]) {
  const families = [...new Set(builds.map((b) => b.family))];
  return families.map((family) => ({
    family,
    builds: builds.filter((b) => b.family === family),
  }));
}

function CopyChip({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
      setCopied(true);
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission failures.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${text}`}
      class="group flex w-full min-w-0 max-w-full cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-lg bg-sunken px-3 py-1.5 text-left transition-colors hover:bg-line sm:inline-flex sm:w-auto"
    >
      <code class="block min-w-0 flex-1 overflow-x-auto py-0.5 pr-3 whitespace-nowrap bg-transparent p-0 font-mono text-xs text-heading [scrollbar-width:none]">
        {text}
      </code>
      <span class="flex shrink-0 items-center gap-1 border-l border-line pl-2.5 font-sans text-[11px] font-medium text-muted group-hover:text-heading">
        <Icon
          name={copied ? "check" : "content_copy"}
          size={13}
          gradient={copied}
        />
        <span>{copied ? "Copied" : "Copy"}</span>
      </span>
    </button>
  );
}

function BuildRow({
  build,
  file,
  note,
  highlighted = false,
}: {
  build: Build;
  file?: DownloadFile;
  note: string;
  highlighted?: boolean;
}) {
  const body = (
    <>
      <span class="min-w-0 flex-1">
        <span class="block font-medium text-heading">{build.arch}</span>
        <span class="block text-[13px] leading-snug text-muted">{note}</span>
      </span>
      {file ? (
        <span class="flex shrink-0 items-center gap-2 text-sm text-muted tabular-nums">
          {file.size !== undefined && <span>{megabytes(file.size)}</span>}
          <Icon name="download" size={22} className="text-accent" />
        </span>
      ) : (
        <span class="shrink-0 text-[13px] text-muted">Not in this release</span>
      )}
    </>
  );

  const box = `flex min-h-15 items-center gap-4 rounded-md px-4.5 py-2 ${
    highlighted ? "bg-active" : "bg-raised"
  }`;

  return (
    <li>
      {file ? (
        <a
          class={`${box} transition-colors hover:bg-active`}
          href={file.href}
          aria-label={`Download ${build.family} ${build.arch}${file.size === undefined ? "" : `, ${megabytes(file.size)}`}`}
        >
          {body}
        </a>
      ) : (
        <div class={box}>{body}</div>
      )}
    </li>
  );
}

function FamilyTiles({
  groups,
  fileFor,
  noteFor,
  visitorFamily,
  detectedKey,
}: {
  groups: { family: string; builds: Build[] }[];
  fileFor: (build: Build) => DownloadFile | undefined;
  noteFor: (build: Build) => string;
  visitorFamily?: string;
  detectedKey?: string;
}) {
  return (
    <>
      {groups.map((group) => {
        const yours = Boolean(visitorFamily && group.family === visitorFamily);
        return (
          <div key={group.family} class="card flex min-w-0 flex-col gap-5 p-6">
            <div class="flex items-center gap-3 text-heading">
              <span class={yours ? "text-accent" : "text-muted"}>
                <PlatformIcon build={group.builds[0].key} size={24} />
              </span>
              <h3 class="text-2xl leading-tight">{group.family}</h3>
              {yours && (
                <span class="ml-auto rounded-full bg-accent/16 px-2.5 py-0.5 text-xs font-bold text-accent-hot">
                  Your system
                </span>
              )}
            </div>
            <ul class="flex flex-col gap-1.5">
              {group.builds.map((build) => (
                <BuildRow
                  key={build.key}
                  build={build}
                  file={fileFor(build)}
                  note={noteFor(build)}
                  highlighted={Boolean(detectedKey && detectedKey === build.key)}
                />
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}

export default function DownloadApp() {
  const [detectedKey, setDetectedKey] = useState<string | undefined>(undefined);
  const [visitorFamily, setVisitorFamily] = useState<string | undefined>(
    undefined,
  );
  const [installerError, setInstallerError] = useState<string>();
  const [releases, setReleases] = useState<ServerRelease[] | null>(null);
  const [releaseError, setReleaseError] = useState(false);
  const [channel, setChannel] = useState<ServerRelease["id"] | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const params = new URLSearchParams(window.location.search);
    setInstallerError(installerErrorMessage(params.get("installer_error")));

    const familyMatch = detectVisitorDesktopFamily();
    if (familyMatch) setVisitorFamily(familyMatch.family);

    detectInstaller(navigator)
      .then((key) => {
        if (!controller.signal.aborted && key) {
          setDetectedKey(key);
          const matched = PLATFORMS.find((b) => b.key === key);
          if (matched) setVisitorFamily(matched.family);
        }
      })
      .catch(() => {});

    fetch(url("/api/server-builds/"), { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load server builds");
        return (await response.json()) as ServerRelease[];
      })
      .then((list) => {
        if (!controller.signal.aborted) setReleases(list);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setReleaseError(true);
      });

    return () => {
      controller.abort();
    };
  }, []);

  const platformGroups = useMemo(() => groupByFamily(PLATFORMS), []);

  const serverGroups = useMemo(() => groupByFamily(SERVERS), []);

  const availableChannels = releases ?? [];

  const selectedServerChannel =
    availableChannels.find((entry) => entry.id === channel) ??
    availableChannels[0];

  return (
    <div>
      <section aria-labelledby="installer-downloads">
        <h2 id="installer-downloads" class="sr-only">
          Installer downloads
        </h2>
        {installerError && (
          <div role="alert" class="card mb-4 flex gap-3 p-5 text-heading">
            <Icon name="warning" size={20} className="mt-0.5 text-accent" />
            <div>
              <p><strong>Installer download failed.</strong> {installerError}</p>
              <p class="mt-1 text-sm text-muted">Choose your installer below to try again.</p>
            </div>
          </div>
        )}
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FamilyTiles
            groups={platformGroups}
            fileFor={(build) => {
              const href = installerPath(build.key);
              return href ? { href } : undefined;
            }}
            noteFor={installerNote}
            visitorFamily={visitorFamily}
            detectedKey={detectedKey}
          />
        </div>

        <div class="mt-6 max-w-[54em] space-y-3 text-[15px]">
          <p>
            See the{" "}
            <a href={docPath("INSTALLER")} class="link">installer guide</a>{" "}
            for setup, updates, repair, uninstall and logs.
          </p>
          <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>
              On Linux, make the downloaded binary executable before running it:
            </span>
            <CopyChip text="chmod +x neoomsi-installer && ./neoomsi-installer" />
          </div>
          <p>
            Using a steering wheel or pedals on Linux? Read the{" "}
            <a href={docPath("LINUX_CONTROLLER_AXES")} class="link">
              Linux controller axes guide
            </a>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="servers-heading" class="pt-22">
        <h2 id="servers-heading" class="title">
          Dedicated server
        </h2>
        <div class="title-bar" />
        <div class="mb-7 flex flex-wrap items-center justify-between gap-5">
          <p class="max-w-[560px] text-[17px]">
            For hosting a multiplayer session on a separate machine, no GPU
            required. See the{" "}
            <a class="link" href={docPath("SERVER")}>
              server guide
            </a>
            .
          </p>
          {availableChannels.length > 1 && (
            <div class="pills" role="group" aria-label="Server build channel">
              {availableChannels.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  class="pill"
                  aria-pressed={selectedServerChannel?.id === entry.id}
                  onClick={() => setChannel(entry.id)}
                >
                  <span>{entry.label}</span>
                  <span class="opacity-75">{entry.version}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {selectedServerChannel ? (
          <>
            {availableChannels.length === 1 && (
              <p class="mb-4 text-sm text-muted tabular-nums">
                {selectedServerChannel.label} · {selectedServerChannel.version}
              </p>
            )}
            <div class="grid gap-4 md:grid-cols-2">
              <FamilyTiles
                groups={serverGroups}
                fileFor={(build) => {
                  const size = selectedServerChannel.downloads[build.key];
                  return size !== undefined
                    ? {
                        href: serverDownloadPath(build.key, selectedServerChannel),
                        size,
                      }
                    : undefined;
                }}
                noteFor={(build) => build.key.startsWith("server-linux-")
                  ? "Setup script downloads the server from Atlas"
                  : build.note}
              />
            </div>
          </>
        ) : (
          <p class="text-muted">
            {releaseError
              ? "Could not load server downloads from Atlas. Try again shortly."
              : releases
                ? "No server builds have been published yet."
                : "Loading server builds…"}
          </p>
        )}
      </section>
    </div>
  );
}
