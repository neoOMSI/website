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
        <span class="block font-semibold text-heading">{build.arch}</span>
        <span class="block text-[14.5px] leading-snug text-muted">{note}</span>
      </span>
      {file ? (
        <span class="file-get flex shrink-0 items-center gap-1.5 text-[14px] text-muted tabular-nums">
          {file.size !== undefined && <span>{megabytes(file.size)}</span>}
          <Icon name="download" size={20} />
        </span>
      ) : (
        <span class="shrink-0 text-[13.5px] text-muted">
          Not in this release
        </span>
      )}
    </>
  );

  return (
    <li>
      {file ? (
        <a
          class={`file -mx-3 relative ${
            highlighted
              ? "bg-sunken/70 before:absolute before:inset-y-2 before:left-0 before:w-[2px] before:rounded-full before:bg-[var(--brand-middle)]"
              : ""
          }`}
          href={file.href}
          aria-label={`Download ${build.family} ${build.arch}${file.size === undefined ? "" : `, ${megabytes(file.size)}`}`}
        >
          {body}
        </a>
      ) : (
        <div class="-mx-3 flex items-center gap-3 px-3 py-2.5">{body}</div>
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
          <div key={group.family} class="card flex min-w-0 flex-col gap-3 p-5">
            <div class="flex items-center gap-3 text-heading">
              <span class={yours ? "brand-accent" : ""}>
                <PlatformIcon build={group.builds[0].key} size={24} />
              </span>
              <h3 class="text-[1.2rem]">{group.family}</h3>
              {yours && (
                <span class="ml-auto rounded-full bg-line px-2.5 py-0.5">
                  <span class="brand-accent block text-[13px] leading-snug font-medium">
                    Your system
                  </span>
                </span>
              )}
            </div>
            <ul class="space-y-1">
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

  const recommended = useMemo(
    () => PLATFORMS.find((b) => b.key === detectedKey),
    [detectedKey],
  );
  const recommendedHref = recommended ? installerPath(recommended.key) : undefined;

  const platformGroups = useMemo(() => groupByFamily(PLATFORMS), []);

  const serverGroups = useMemo(() => groupByFamily(SERVERS), []);

  const availableChannels = releases ?? [];

  const selectedServerChannel =
    availableChannels.find((entry) => entry.id === channel) ??
    availableChannels[0];

  return (
    <div>
      <div class="flex flex-wrap items-center gap-4">
        {recommended && recommendedHref ? (
          <>
            <a href={recommendedHref} class="btn gap-2">
              <PlatformIcon build={recommended.key} size={20} />
              <span>
                Download for {recommended.family} ({recommended.arch})
              </span>
            </a>
            <a
              href={url("/download/#installer-downloads")}
              class="text-sm text-muted underline underline-offset-4 transition-colors hover:text-heading"
            >
              All systems
            </a>
          </>
        ) : (
          <a href={url("/download/#installer-downloads")} class="btn gap-2">
            <Icon name="download" size={20} />
            <span>Choose your installer</span>
          </a>
        )}
        <a
          href={docPath("SYSTEM_REQUIREMENTS")}
          class="text-sm text-muted underline underline-offset-4 transition-colors hover:text-heading"
        >
          System requirements
        </a>
      </div>

      <section
        aria-labelledby="installer-downloads"
        class="mt-14 sm:mt-16"
      >
        <h2 id="installer-downloads" class="section-title scroll-mt-24">
          Installer downloads
        </h2>
        {installerError && (
          <div role="alert" class="card mt-4 border-l-4 border-l-[var(--brand-middle)] p-4 text-heading">
            <p><strong>Installer download failed.</strong> {installerError}</p>
            <p class="mt-1 text-sm text-muted">Choose your installer below to try again.</p>
          </div>
        )}
        <div class="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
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

        <div class="mt-5 max-w-[54em] space-y-3 text-[15.5px] leading-relaxed text-muted">
          <p>
            Check the{" "}
            <a href={docPath("SYSTEM_REQUIREMENTS")} class="link">system requirements</a>{" "}
            for minimum and recommended specs, plus tips to improve performance.
          </p>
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
          <p class="text-sm">
            Using a steering wheel or pedals on Linux? Read the{" "}
            <a href={docPath("LINUX_CONTROLLER_AXES")} class="link">
              Linux controller axes guide
            </a>
            .
          </p>
        </div>
      </section>

      <section
        aria-labelledby="servers-heading"
        class="mt-20 grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
      >
        <div>
          <h2 id="servers-heading" class="section-title">
            Dedicated server
          </h2>
          <p class="mt-3 max-w-[24em] text-[16px] text-muted">
            For hosting a multiplayer session on a separate machine. See the{" "}
            <a class="link" href={docPath("SERVER")}>
              server guide
            </a>
            .
          </p>
        </div>

        <div class="min-w-0">
          {availableChannels.length > 1 && (
            <div class="mb-5">
              <div
                class="flex w-full flex-col gap-1 rounded-lg bg-sunken/70 p-1 sm:inline-flex sm:w-auto sm:flex-row sm:flex-wrap"
                role="group"
                aria-label="Server build channel"
              >
                {availableChannels.map((entry) => {
                  const active = selectedServerChannel?.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChannel(entry.id)}
                      class={`inline-flex w-full cursor-pointer items-center justify-between gap-2 whitespace-nowrap rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors sm:w-auto sm:justify-start ${
                        active
                          ? "bg-[var(--card)] text-heading"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <span>{entry.label}</span>
                      <span
                        class={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                          active
                            ? "bg-sunken text-heading"
                            : "bg-sunken/60 text-muted"
                        }`}
                      >
                        {entry.version}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selectedServerChannel ? (
            <>
              {availableChannels.length === 1 && (
                <p class="mb-4 text-sm text-muted tabular-nums">
                  {selectedServerChannel.label} ·{" "}
                  {selectedServerChannel.version}
                </p>
              )}
              <div class="grid gap-3 sm:grid-cols-2">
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
            <p class="text-sm text-muted">
              {releaseError
                ? "Could not load server downloads from Atlas. Try again shortly."
                : releases
                  ? "No server builds have been published yet."
                  : "Loading server builds…"}
            </p>
          )}
        </div>
      </section>

      <p class="mt-20 flex items-center gap-2 text-muted">
        <Icon name="history" size={20} />
        <span>
          Looking for previous versions or changelogs? Visit{" "}
          <a class="link" href={url("/releases/")}>
            Releases
          </a>
          .
        </span>
      </p>
    </div>
  );
}
