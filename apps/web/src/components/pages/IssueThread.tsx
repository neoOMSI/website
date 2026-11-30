import type { CSSProperties } from "preact";
import Icon from "../Icon";
import IssueStatePill from "../IssueStatePill";
import { ago, date, type Comment, type Issue, type User } from "../../lib/github";
import { url } from "../../lib/routes";
import { renderUntrustedMarkdown } from "../../lib/sanitize";

export interface IssueThreadProps {
  issue: Issue;
  comments: Comment[];
}

export default function IssueThread({ issue, comments }: IssueThreadProps) {
  const authorLogin = issue.user?.login;
  const issueBodyHtml = issue.body
    ? renderUntrustedMarkdown(issue.body)
    : "<p><em>No description provided.</em></p>";

  const participants: User[] = [];
  const seen = new Set<string>();
  for (const user of [issue.user, ...comments.map((c) => c.user)]) {
    if (user && !seen.has(user.login)) {
      seen.add(user.login);
      participants.push(user);
    }
  }

  return (
    <div class="space-y-8">
      <header class="space-y-4 pb-4">
        <nav
          aria-label="Breadcrumb"
          class="flex items-center gap-2 text-xs font-medium text-muted"
        >
          <a
            href={url("/issues/")}
            class="link inline-flex items-center gap-1"
          >
            <Icon name="arrow_back" size={14} />
            <span>Issues</span>
          </a>
          <span aria-hidden="true">/</span>
          <span class="font-mono text-ink">#{issue.number}</span>
        </nav>

        <div class="flex flex-wrap items-center gap-2.5">
          <IssueStatePill state={issue.state} size="md" />
          <span class="rounded bg-sunken px-2 py-0.5 text-xs font-mono text-muted">
            #{issue.number}
          </span>
          <span class="text-xs text-muted">
            Opened <time dateTime={issue.created_at}>{date(issue.created_at)}</time> ({ago(issue.created_at)})
            {authorLogin ? ` by ${authorLogin}` : ""}
          </span>
          <span class="text-xs text-muted">·</span>
          <span class="text-xs text-muted">
            {comments.length} {comments.length === 1 ? "comment" : "comments"}
          </span>
        </div>

        <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-heading leading-tight">
          {issue.title}
        </h1>
      </header>

      <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-start">
        <ol class="thread">
          <li class="post">
            {issue.user?.avatar_url ? (
              <img
                src={issue.user.avatar_url}
                alt={authorLogin ?? "Author"}
                width={40}
                height={40}
                class="post-avatar"
              />
            ) : (
              <div class="post-avatar bg-sunken flex items-center justify-center text-muted">
                <Icon name="person" size={20} />
              </div>
            )}

            <article class="issue-post author-post flex-1 min-w-0 rounded-xl overflow-hidden shadow-md shadow-black/15 light:shadow-black/5">
              <header class="author-post-head flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b">
                <div class="flex items-center gap-2.5">
                  <span class="text-sm font-semibold text-heading">
                    {authorLogin ?? "ghost"}
                  </span>
                  <span class="author-badge rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-heading">
                    Author
                  </span>
                </div>
                <time dateTime={issue.created_at} class="text-xs text-muted">
                  {ago(issue.created_at)}
                </time>
              </header>
              <div
                class="doc doc-plain p-5 sm:p-6 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: issueBodyHtml }}
              />
            </article>
          </li>

          {comments.map((comment, idx) => {
            const cUser = comment.user;
            const isAuthor = Boolean(authorLogin && cUser?.login === authorLogin);
            const html = comment.body
              ? renderUntrustedMarkdown(comment.body)
              : "<p><em>Empty comment.</em></p>";
            const key = comment.id ?? idx;

            return (
              <li key={key} class="post">
                {cUser?.avatar_url ? (
                  <img
                    src={cUser.avatar_url}
                    alt={cUser.login}
                    width={40}
                    height={40}
                    loading="lazy"
                    class="post-avatar"
                  />
                ) : (
                  <div class="post-avatar bg-sunken flex items-center justify-center text-muted">
                    <Icon name="person" size={20} />
                  </div>
                )}

                <article
                  class={`flex-1 min-w-0 rounded-xl overflow-hidden ${
                    isAuthor ? "issue-post author-post" : "card"
                  }`}
                >
                  <header
                    class={`flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-line ${
                      isAuthor ? "author-post-head" : "bg-sunken/40"
                    }`}
                  >
                    <div class="flex items-center gap-2.5">
                      <span class="text-sm font-semibold text-heading">
                        {cUser?.login ?? "ghost"}
                      </span>
                      {isAuthor && (
                        <span class="author-badge rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-heading">
                          Author
                        </span>
                      )}
                    </div>
                    <time dateTime={comment.created_at} class="text-xs text-muted">
                      {ago(comment.created_at)}
                    </time>
                  </header>
                  <div
                    class="doc doc-plain p-5 sm:p-6 text-sm leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </article>
              </li>
            );
          })}
        </ol>

        <aside class="lg:sticky lg:top-24 space-y-4">
          <div class="card p-5 space-y-2.5">
            <a
              href={issue.html_url}
              target="_blank"
              rel="noopener noreferrer"
              class="btn w-full justify-center gap-2 text-sm"
            >
              <Icon name="open_in_new" size={16} />
              <span>Comment on GitHub</span>
            </a>
            <a href={url("/issues/")} class="btn-quiet w-full justify-center gap-2 text-sm">
              <Icon name="arrow_back" size={16} />
              <span>All issues</span>
            </a>
          </div>

          <div class="card p-5 space-y-2.5">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-muted">
              Labels
            </h2>
            {issue.labels.length > 0 ? (
              <div class="flex flex-wrap gap-1.5">
                {issue.labels.map((label) => (
                  <span
                    key={label.name}
                    style={{ "--lc": `#${label.color}` } as CSSProperties}
                    class="label"
                  >
                    {label.name}
                  </span>
                ))}
              </div>
            ) : (
              <p class="text-xs text-muted">No labels</p>
            )}
          </div>

          <div class="card p-5 space-y-3">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-muted">
              Participants ({participants.length})
            </h2>
            {participants.length > 0 ? (
              <div class="flex flex-wrap gap-2">
                {participants.map((p) => (
                  <a
                    key={p.login}
                    href={`https://github.com/${p.login}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={p.login}
                    class="inline-flex items-center gap-1.5 rounded-full bg-sunken/70 pr-2.5 pl-1 py-0.5 text-xs text-ink hover:bg-sunken transition-colors"
                  >
                    <img
                      src={p.avatar_url}
                      alt={p.login}
                      width={20}
                      height={20}
                      loading="lazy"
                      class="rounded-full"
                    />
                    <span>{p.login}</span>
                  </a>
                ))}
              </div>
            ) : (
              <p class="text-xs text-muted">None</p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
