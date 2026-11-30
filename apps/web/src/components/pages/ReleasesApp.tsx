import { useEffect, useMemo, useState } from "preact/hooks";
import GitHubErrorCard from "../GitHubErrorCard";
import Icon from "../Icon";
import {
  branchLabel,
  fetchAtlasReleases,
  type AtlasRelease,
} from "../../lib/atlas";
import { formatAgo, formatDate } from "../../lib/format";
import { stripReleaseDownloadsSection } from "../../lib/github";
import { isAbortError } from "../../lib/http";
import { GITHUB_RELEASES_URL, url } from "../../lib/routes";
import { renderUntrustedMarkdown } from "../../lib/sanitize";

type BranchFilter = "all" | "release" | "rc" | "nightly";

const CHANNEL_FILTERS: { id: Exclude<BranchFilter, "all">; label: string }[] = [
  { id: "release", label: "Stable" },
  { id: "rc", label: "Release candidate" },
  { id: "nightly", label: "Nightly" },
];

const BRANCH_TONES: Record<string, string> = {
  nightly: "bg-sunken text-ink",
  rc: "bg-sunken text-ink",
  release: "bg-emerald-500/15 text-emerald-400 light:text-emerald-700",
};

export default function ReleasesApp() {
  const [releases, setReleases] = useState<AtlasRelease[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<BranchFilter>("all");

  useEffect(() => {
    const controller = new AbortController();
    fetchAtlasReleases({ signal: controller.signal })
      .then((list) => {
        if (!controller.signal.aborted) setReleases(list);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error
            ? err.message
            : "Could not load releases from Atlas.",
        );
      });
    return () => {
      controller.abort();
    };
  }, []);

  const latestKey = useMemo(() => {
    const first = releases?.[0];
    return first ? `${first.branch}/${first.version}` : undefined;
  }, [releases]);

  const filterOptions = useMemo(() => {
    const list = releases ?? [];
    const options: { id: BranchFilter; label: string; count: number }[] = [
      { id: "all", label: "All", count: list.length },
    ];
    for (const ch of CHANNEL_FILTERS) {
      const count = list.filter((r) => r.branch === ch.id).length;
      if (count > 0) options.push({ id: ch.id, label: ch.label, count });
    }
    return options;
  }, [releases]);

  const filtered = useMemo(() => {
    if (!releases) return [];
    if (filter === "all") return releases;
    return releases.filter((r) => r.branch === filter);
  }, [releases, filter]);

  if (error) {
    return (
      <GitHubErrorCard
        title="Could not load releases from Atlas."
        message="Try again shortly, or browse tagged releases on GitHub."
        href={GITHUB_RELEASES_URL}
        ctaLabel="View on GitHub"
      />
    );
  }

  if (releases === null) {
    return (
      <div class="card flex items-center gap-3 p-6 text-sm text-muted">
        <span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--brand-middle)] border-t-transparent" />
        <span>Loading release history…</span>
      </div>
    );
  }

  if (releases.length === 0) {
    return (
      <div class="card flex flex-wrap items-center justify-between gap-3 p-6 text-sm text-muted">
        <span>No releases are available yet.</span>
        <a href={url("/download/")} class="link text-sm font-medium">
          Get the installer
        </a>
      </div>
    );
  }

  return (
    <div class="space-y-8">
      {filterOptions.length > 2 && (
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div
            class="inline-flex flex-wrap gap-1 rounded-lg bg-sunken/70 p-1"
            role="group"
            aria-label="Filter releases by channel"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.id)}
                  class={`inline-flex cursor-pointer items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[var(--card)] text-heading"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    class={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                      active
                        ? "bg-sunken text-heading"
                        : "bg-sunken/70 text-muted"
                    }`}
                  >
                    {opt.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p class="text-xs text-muted">
            Showing <span class="font-semibold text-heading">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "release" : "releases"}
          </p>
        </div>
      )}

      <ol class="timeline">
        {filtered.map((r, idx) => {
          const key = `${r.branch}/${r.version}`;
          const isLatest = key === latestKey;
          const label = branchLabel(r.branch);
          const tone = BRANCH_TONES[r.branch];
          const cleanedBody = stripReleaseDownloadsSection(r.changelog);
          const notesHtml = cleanedBody ? renderUntrustedMarkdown(cleanedBody) : "";

          return (
            <li key={key} class={isLatest ? "latest" : undefined}>
              <div class="when">
                <div class="lg:sticky lg:top-24">
                  <time
                    dateTime={r.timestamp}
                    class="font-semibold text-heading whitespace-nowrap"
                  >
                    {formatDate(r.timestamp)}
                  </time>
                  <span>{formatAgo(r.timestamp)}</span>
                </div>
              </div>

              <div class="stop">
                <article class="card p-5 sm:p-6">
                  <details open={idx < 2} class="group">
                    <summary class="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-2 [&::-webkit-details-marker]:hidden">
                      <h2 class="text-xl font-semibold text-heading sm:text-2xl">
                        {r.version}
                      </h2>
                      {isLatest && (
                        <span class="label brand-label">Latest</span>
                      )}
                      {label && tone && (
                        <span
                          class={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${tone}`}
                        >
                          {label}
                        </span>
                      )}
                      <span class="ml-auto inline-flex items-center gap-1 text-sm text-muted transition-colors group-hover:text-heading">
                        <span class="group-open:hidden">Show notes</span>
                        <span class="hidden group-open:inline">Hide notes</span>
                        <Icon
                          name="expand_more"
                          size={18}
                          className="transition-transform group-open:rotate-180"
                        />
                      </span>
                    </summary>

                    <div class="mt-4 border-t border-line pt-4">
                      {notesHtml ? (
                        <div
                          class="doc doc-plain text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: notesHtml }}
                        />
                      ) : (
                        <p class="text-sm italic text-muted">
                          No release notes provided.
                        </p>
                      )}
                    </div>
                  </details>
                </article>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
