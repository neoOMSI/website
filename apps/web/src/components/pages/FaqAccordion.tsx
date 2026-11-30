import { useId, useMemo, useState } from "preact/hooks";
import type { Question } from "@neoomsi/brand";
import Icon from "../Icon";

export interface FaqAccordionProps {
  list: Question[];
  level?: 2 | 3;
  searchable?: boolean;
}

type Topic =
  | "All"
  | "Getting started"
  | "Compatibility"
  | "Graphics & Audio"
  | "Platforms & Multiplayer";

const TOPICS: Topic[] = [
  "All",
  "Getting started",
  "Compatibility",
  "Graphics & Audio",
  "Platforms & Multiplayer",
];

function questionTopic(item: Question): Exclude<Topic, "All"> {
  const text = `${item.q} ${item.a}`.toLowerCase();

  if (
    /\b(graphics|dlss|fsr|directx|vulkan|metal|audio|sound|vr|openxr)\b/.test(
      text,
    )
  ) {
    return "Graphics & Audio";
  }
  if (
    /\b(macos|linux|android|mobile|multiplayer|server|dedicated server)\b/.test(
      text,
    )
  ) {
    return "Platforms & Multiplayer";
  }
  if (
    /\b(maps|buses|mods|memory|ram|32-bit|64-bit|wheel|controller|pedals|overwrite|install mods)\b/.test(
      text,
    )
  ) {
    return "Compatibility";
  }
  return "Getting started";
}

export function FaqAccordion({
  list,
  level = 2,
  searchable = false,
}: FaqAccordionProps) {
  const baseId = useId();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic>("All");
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>(
    () => (list.length > 0 ? { [list[0].q]: true } : {}),
  );

  const topicCounts = useMemo(() => {
    const counts: Record<Topic, number> = {
      All: list.length,
      "Getting started": 0,
      Compatibility: 0,
      "Graphics & Audio": 0,
      "Platforms & Multiplayer": 0,
    };
    for (const item of list) {
      counts[questionTopic(item)] += 1;
    }
    return counts;
  }, [list]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase().replace(/\u00a0/g, " ");
    return list.filter((item) => {
      if (searchable && topic !== "All" && questionTopic(item) !== topic) {
        return false;
      }
      if (!trimmed) return true;
      return (
        item.q.toLowerCase().replace(/\u00a0/g, " ").includes(trimmed) ||
        item.a.toLowerCase().replace(/\u00a0/g, " ").includes(trimmed)
      );
    });
  }, [list, query, topic, searchable]);

  const toggle = (question: string) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [question]: !prev[question],
    }));
  };

  const hasFilter = searchable && (query.trim().length > 0 || topic !== "All");
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <div class="space-y-6">
      {searchable && (
        <div class="card space-y-3 p-4">
          <div class="relative">
            <span class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
              <Icon name="search" size={18} />
            </span>
            <input
              type="search"
              value={query}
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
              placeholder="Search FAQ (e.g. Linux, mods, Steam Audio)…"
              aria-label="Filter frequently asked questions"
              class="brand-input w-full rounded-lg border border-line bg-page/70 py-2.5 pr-10 pl-10 text-sm text-ink placeholder:text-muted outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                class="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-muted transition-colors hover:text-ink"
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </div>

          <div
            class="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter FAQ by topic"
          >
            {TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTopic(t)}
                  class={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "border-[var(--brand-middle)] bg-page text-heading"
                      : "border-line bg-sunken/50 text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <span>{t}</span>
                  <span class="font-mono text-[11px] opacity-80">
                    {topicCounts[t]}
                  </span>
                </button>
              );
            })}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 text-xs text-muted">
            <span>
              Showing <strong class="font-semibold text-heading">{filtered.length}</strong> of{" "}
              {list.length} {list.length === 1 ? "question" : "questions"}
            </span>
            {hasFilter && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTopic("All");
                }}
                class="link cursor-pointer font-medium"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div class="card space-y-3 p-8 text-center text-sm text-muted">
          <p>
            No questions match{" "}
            {query.trim() ? <>&ldquo;{query.trim()}&rdquo;</> : "the selected topic"}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic("All");
            }}
            class="btn-quiet cursor-pointer text-xs"
          >
            Show all questions
          </button>
        </div>
      ) : (
        <dl class="divide-y divide-line border-y border-line">
          {filtered.map((item, idx) => {
            const isOpen = Boolean(openQuestions[item.q]);
            const btnId = `${baseId}-q-${idx}`;
            const panelId = `${baseId}-a-${idx}`;
            return (
              <div key={item.q} class="py-5 sm:py-6">
                <dt>
                  <Heading class="m-0 text-[1.15rem] leading-snug">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.q)}
                      class="group flex w-full cursor-pointer items-start justify-between gap-4 text-left font-medium text-heading"
                    >
                      <span class="brand-accent-hover">{item.q}</span>
                      <span
                        class={`mt-0.5 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <Icon name="expand_more" size={22} />
                      </span>
                    </button>
                  </Heading>
                </dt>
                <dd
                  id={panelId}
                  aria-labelledby={btnId}
                  class={`grid transition-[grid-template-rows,visibility] duration-200 ease-out ${
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div class="overflow-hidden">
                    <p
                      class={`max-w-[44em] pt-2 text-[16px] leading-relaxed text-muted transition-opacity duration-200 ${
                        isOpen ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}

export default FaqAccordion;
