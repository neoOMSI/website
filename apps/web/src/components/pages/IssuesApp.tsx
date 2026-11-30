import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { CSSProperties } from "preact";
import { REPO } from "@neoomsi/brand";
import GitHubErrorCard from "../GitHubErrorCard";
import Icon from "../Icon";
import { ago, fetchIssues, type Issue, type Label } from "../../lib/github";
import { isAbortError } from "../../lib/http";
import { url } from "../../lib/routes";

const ISSUE_STATES = ["open", "closed", "all"] as const;
type IssueState = (typeof ISSUE_STATES)[number];

const OPEN_COLOR = "#3fb950";
const CLOSED_COLOR = "#a371f7";

function StateIcon({ state }: { state: string }) {
  return state === "open" ? (
    <svg
      viewBox="0 0 16 16"
      aria-label="Open"
      style={{ width: 18, height: 18, flex: "none", color: OPEN_COLOR }}
    >
      <circle
        cx="8"
        cy="8"
        r="6.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="8" r="1.75" fill="currentColor" />
    </svg>
  ) : (
    <span
      aria-label="Closed"
      class="inline-flex shrink-0"
      style={{ color: CLOSED_COLOR }}
    >
      <Icon name="check_circle" size={18} />
    </span>
  );
}

export default function IssuesApp() {
  const [stateFilter, setStateFilter] = useState<IssueState>("open");
  const [cache, setCache] = useState<Partial<Record<IssueState, Issue[]>>>({});
  const fetchedStates = useRef<Set<IssueState>>(new Set());
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  useEffect(() => {
    if (fetchedStates.current.has(stateFilter)) {
      setLoading(false);
      setError(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchIssues(stateFilter, { signal: controller.signal })
      .then((items) => {
        if (controller.signal.aborted) return;
        const onlyIssues = items.filter((i) => !i.pull_request);
        fetchedStates.current.add(stateFilter);
        setCache((prev) => ({ ...prev, [stateFilter]: onlyIssues }));
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setError(
          err instanceof Error
            ? err.message
            : "Could not load issues from GitHub.",
        );
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [stateFilter]);

  const currentIssues = cache[stateFilter] ?? [];

  const availableLabels = useMemo(() => {
    const map = new Map<string, { label: Label; count: number }>();
    for (const issue of currentIssues) {
      for (const label of issue.labels) {
        const existing = map.get(label.name);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(label.name, { label, count: 1 });
        }
      }
    }
    return [...map.values()].sort(
      (a, b) => b.count - a.count || a.label.name.localeCompare(b.label.name),
    );
  }, [currentIssues]);

  const filteredIssues = useMemo(() => {
    const q = query.trim().toLowerCase();
    const numQuery = q.startsWith("#") ? q.slice(1) : q;

    return currentIssues.filter((issue) => {
      if (selectedLabels.length > 0) {
        const names = new Set(issue.labels.map((l) => l.name));
        if (!selectedLabels.every((sel) => names.has(sel))) {
          return false;
        }
      }
      if (!q) return true;
      if (/^\d+$/.test(numQuery) && String(issue.number).includes(numQuery)) {
        return true;
      }
      if (issue.title.toLowerCase().includes(q)) return true;
      return issue.labels.some((l) => l.name.toLowerCase().includes(q));
    });
  }, [currentIssues, query, selectedLabels]);

  const toggleLabel = (name: string) => {
    setSelectedLabels((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name],
    );
  };

  const hasActiveFilters =
    selectedLabels.length > 0 || query.trim().length > 0 || stateFilter !== "open";

  const clearAllFilters = () => {
    setSelectedLabels([]);
    setQuery("");
    setStateFilter("open");
  };

  return (
    <div class="space-y-6">
      <div class="card p-4 sm:p-5 space-y-4">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-3">
            <div
              class="inline-flex flex-wrap gap-1 rounded-lg bg-sunken/70 p-1"
              role="group"
              aria-label="Issue state"
            >
              {ISSUE_STATES.map((st) => {
                const active = stateFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStateFilter(st)}
                    class={`capitalize rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[var(--card)] text-heading"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>

            {!loading && !error && (
              <span class="text-xs text-muted">
                <strong class="font-semibold text-heading">{filteredIssues.length}</strong>{" "}
                of {currentIssues.length}{" "}
                {currentIssues.length === 1 ? "issue" : "issues"}
              </span>
            )}
          </div>

          <div class="flex items-center gap-2 w-full md:w-auto">
            <div class="relative flex-1 md:w-80">
              <span class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
                <Icon name="search" size={18} />
              </span>
              <input
                type="search"
                value={query}
                onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
                placeholder="Search title, label, or #number…"
                aria-label="Search issues"
                class="brand-input w-full rounded-lg border border-line bg-page/70 pl-10 pr-9 py-2 text-sm text-ink placeholder:text-muted outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink cursor-pointer"
                >
                  <Icon name="close" size={16} />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                class="btn-quiet shrink-0 gap-1.5 px-3 py-2 text-xs cursor-pointer"
              >
                <Icon name="close" size={14} />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>

        {availableLabels.length > 0 && (
          <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-line">
            <span class="inline-flex items-center gap-1 text-xs font-medium text-muted mr-1">
              <Icon name="filter_list" size={14} />
              <span>Labels</span>
            </span>
            {availableLabels.map(({ label, count }) => {
              const active = selectedLabels.includes(label.name);
              return (
                <button
                  key={label.name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleLabel(label.name)}
                  style={{ "--lc": `#${label.color}` } as CSSProperties}
                  class="label-filter inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{label.name}</span>
                  <span class="text-[11px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {loading && (
        <div class="card p-6 flex items-center gap-3 text-sm text-muted">
          <span class="inline-block h-4 w-4 rounded-full border-2 border-[var(--brand-middle)] border-t-transparent animate-spin" />
          <span>Loading issues from GitHub…</span>
        </div>
      )}

      {error && !loading && (
        <GitHubErrorCard
          title="Unable to load issues"
          message={error}
          href={`https://github.com/${REPO}/issues`}
          ctaLabel="Open GitHub Issues"
        />
      )}

      {!loading && !error && filteredIssues.length === 0 && (
        <div class="card p-10 text-center space-y-3">
          <p class="text-sm text-muted">
            No {stateFilter === "all" ? "" : `${stateFilter} `}issues match your filters.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              class="btn-quiet text-xs cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      )}

      {!loading && !error && filteredIssues.length > 0 && (
        <div class="card divide-y divide-line overflow-hidden">
          {filteredIssues.map((issue) => (
            <a
              key={issue.number}
              href={url(`/issues/${issue.number}/`)}
              class="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-sunken/50 transition-colors"
            >
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mt-0.5 shrink-0">
                  <StateIcon state={issue.state} />
                </span>
                <div class="space-y-1.5 min-w-0">
                  <div class="flex flex-wrap items-baseline gap-2">
                    <h2 class="text-sm sm:text-base font-medium text-heading group-hover:text-[var(--brand-middle)] transition-colors leading-snug">
                      {issue.title}
                    </h2>
                    {issue.labels.length > 0 && (
                      <span class="inline-flex flex-wrap items-center gap-1.5">
                        {issue.labels.map((label) => (
                          <span
                            key={label.name}
                            style={{ "--lc": `#${label.color}` } as CSSProperties}
                            class="label"
                          >
                            {label.name}
                          </span>
                        ))}
                      </span>
                    )}
                  </div>

                  <div class="text-xs text-muted">
                    <span class="font-mono">#{issue.number}</span> · Opened{" "}
                    {ago(issue.created_at)}
                    {issue.user?.login ? ` by ${issue.user.login}` : ""}
                  </div>
                </div>
              </div>

              <div class="flex items-center gap-3 shrink-0 text-xs text-muted">
                {issue.comments > 0 && (
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-sunken px-2.5 py-1">
                    <Icon name="chat" size={14} />
                    <span>{issue.comments}</span>
                  </span>
                )}
                <Icon
                  name="chevron_right"
                  size={18}
                  className="hidden sm:block text-muted group-hover:translate-x-0.5 transition-transform"
                />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
