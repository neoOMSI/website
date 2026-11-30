import Icon from "./Icon";

export interface GitHubErrorCardProps {
  title: string;
  message: string;
  href: string;
  ctaLabel: string;
  className?: string;
}

export default function GitHubErrorCard({
  title,
  message,
  href,
  ctaLabel,
  className = "card p-6",
}: GitHubErrorCardProps) {
  return (
    <div
      class={`flex flex-wrap items-center justify-between gap-4 ${className}`}
    >
      <div class="flex items-start gap-3">
        <Icon
          name="warning"
          size={20}
          className="text-[var(--brand-middle)] shrink-0 mt-0.5"
        />
        <div class="space-y-0.5">
          <p class="text-sm font-medium text-heading">{title}</p>
          <p class="text-xs text-muted">{message}</p>
        </div>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        class="btn gap-2 text-sm"
      >
        <Icon name="open_in_new" size={16} />
        <span>{ctaLabel}</span>
      </a>
    </div>
  );
}
