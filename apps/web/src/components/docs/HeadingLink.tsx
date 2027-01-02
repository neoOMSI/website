import Icon from "../Icon";

export default function HeadingLink({ id, label }: { id: string; label: string }) {
  return (
    <a
      class="doc-heading-link ml-1 inline-flex size-8 items-center justify-center rounded-md align-middle text-muted no-underline transition-colors hover:bg-active hover:text-accent-hot focus-visible:text-accent-hot"
      href={`#${id}`}
      aria-label={`Copy link to ${label}`}
      title="Copy link to this section"
    >
      <Icon name="link" size={20} />
    </a>
  );
}
