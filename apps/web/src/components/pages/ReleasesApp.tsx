import { useEffect, useMemo, useState } from "preact/hooks";
import Icon from "../Icon";
import {
  branchLabel,
  fetchAtlasReleases,
  type AtlasRelease,
} from "../../lib/atlas";
import { formatDate } from "../../lib/format";
import { stripReleaseDownloadsSection } from "../../lib/github";
import { isAbortError } from "../../lib/http";
import { url } from "../../lib/routes";
import { renderUntrustedMarkdown } from "../../lib/sanitize";

type BranchFilter = "all" | "release" | "rc" | "nightly";

const CHANNEL_FILTERS: { id: Exclude<BranchFilter, "all">; label: string }[] = [
  { id: "release", label: "Stable" },
  { id: "rc", label: "Release candidate" },
  { id: "nightly", label: "Nightly" },
];

const LATEST = [
  {
    branch: "release",
    text: "The current stable version, recommended for most players.",
  },
  {
    branch: "nightly",
    text: "The current nightly. New features first, less tested.",
  },
] as const;

const releaseKey = (release: AtlasRelease) =>
  `${release.branch}/${release.version}`;

function ChannelTag({ branch }: { branch: string }) {
  const label = branchLabel(branch);
  if (!label) return null;
  return (
    <span
      class={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
        branch === "release" ? "bg-accent/16 text-accent-hot" : "bg-white/9 text-ink"
      }`}
    >
      {label}
    </span>
  );
}

function Notes({ release }: { release: AtlasRelease }) {
  const body = stripReleaseDownloadsSection(release.changelog);
  const html = body ? renderUntrustedMarkdown(body) : "";
  return html ? (
    <div
      class="doc doc-plain text-[15px]"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : (
    <p class="text-[15px] text-muted">No release notes provided.</p>
  );
}

function LatestCard({ release, text }: { release: AtlasRelease; text: string }) {
  const [expanded, setExpanded] = useState(false);
  const long = (release.changelog ?? "").length > 600;

  return (
    <article class="card flex min-w-0 flex-col gap-4.5 p-6 sm:p-7">
      <div class="flex flex-wrap items-center gap-3">
        <h2 class="text-[2.125rem] leading-tight tracking-[-0.02em] text-white">
          {release.version}
        </h2>
        <ChannelTag branch={release.branch} />
        <time dateTime={release.timestamp} class="ml-auto text-sm text-muted">
          {formatDate(release.timestamp)}
        </time>
      </div>
      <p class="text-muted">{text}</p>
      <div
        class={
          long && !expanded
            ? "max-h-64 overflow-hidden [mask-image:linear-gradient(black_60%,transparent)]"
            : undefined
        }
      >
        <Notes release={release} />
      </div>
      <div class="mt-auto flex flex-wrap items-center gap-3 pt-1.5">
        <a
          class={`${release.branch === "release" ? "btn" : "btn-quiet"} gap-2 text-sm`}
          href={url("/download/")}
        >
          <span>Download</span>
          <Icon name="download" size={18} />
        </a>
        {long && (
          <button
            type="button"
            class="link min-h-11 cursor-pointer px-2 text-sm font-medium"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Show less" : "Show all changes"}
          </button>
        )}
      </div>
    </article>
  );
}

export default function ReleasesApp() {
  const [releases, setReleases] = useState<AtlasRelease[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<BranchFilter>("all");

  useEffect(() => {
    const controller = new AbortController();
    fetchAtlasReleases({ signal: controller.signal })
      .then((list) => {
        if (!controller.signal.aborted) setReleases(list);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setFailed(true);
      });
    return () => {
      controller.abort();
    };
  }, []);

  const latest = useMemo(
    () =>
      LATEST.flatMap(({ branch, text }) => {
        const release = releases?.find((entry) => entry.branch === branch);
        return release ? [{ release, text }] : [];
      }),
    [releases],
  );

  const earlier = useMemo(() => {
    const shown = new Set(latest.map(({ release }) => releaseKey(release)));
    return (releases ?? []).filter((entry) => !shown.has(releaseKey(entry)));
  }, [releases, latest]);

  const filterOptions = useMemo(
    () => [
      { id: "all" as BranchFilter, label: "All" },
      ...CHANNEL_FILTERS.filter(({ id }) =>
        earlier.some((entry) => entry.branch === id),
      ),
    ],
    [earlier],
  );

  const filtered =
    filter === "all"
      ? earlier
      : earlier.filter((entry) => entry.branch === filter);

  if (failed) {
    return (
      <div class="card flex items-center gap-3 p-6" role="alert">
        <Icon name="warning" size={20} className="text-accent" />
        <p>Could not load releases from Atlas. Reload the page to try again.</p>
      </div>
    );
  }

  if (releases === null) {
    return (
      <div class="card flex items-center gap-3 p-6 text-muted">
        <span class="inline-block size-4 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <span>Loading release history…</span>
      </div>
    );
  }

  if (releases.length === 0) {
    return <p class="card p-6 text-muted">No releases are available yet.</p>;
  }

  return (
    <div>
      <div class="grid gap-4 lg:grid-cols-2">
        {latest.map(({ release, text }) => (
          <LatestCard key={releaseKey(release)} release={release} text={text} />
        ))}
      </div>

      {earlier.length > 0 && (
        <section aria-labelledby="earlier-versions" class="pt-20">
          <div class="mb-6 flex flex-wrap items-center justify-between gap-5">
            <h2 id="earlier-versions" class="title">
              Earlier versions
            </h2>
            {filterOptions.length > 2 && (
              <div class="pills" role="group" aria-label="Release channel">
                {filterOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    class="pill"
                    aria-pressed={filter === option.id}
                    onClick={() => setFilter(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div class="flex flex-col gap-1">
            {filtered.map((release) => (
              <details key={releaseKey(release)} class="fold">
                <summary class="flex min-h-14.5 items-center gap-3.5 px-5 py-3">
                  <div class="flex flex-1 flex-wrap items-center gap-x-3.5 gap-y-1">
                    <h3 class="text-lg sm:min-w-21">{release.version}</h3>
                    <ChannelTag branch={release.branch} />
                    <time
                      dateTime={release.timestamp}
                      class="text-sm text-muted max-sm:w-full sm:ml-auto"
                    >
                      {formatDate(release.timestamp)}
                    </time>
                  </div>
                  <Icon
                    name="expand_more"
                    size={22}
                    className="fold-icon"
                  />
                </summary>
                <div class="px-5 pt-1 pb-5.5">
                  <Notes release={release} />
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
