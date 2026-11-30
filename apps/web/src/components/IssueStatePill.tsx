import Icon from "./Icon";

export interface IssueStatePillProps {
  state: string;
  size?: "sm" | "md";
}

export default function IssueStatePill({
  state,
  size = "sm",
}: IssueStatePillProps) {
  const isOpen = state === "open";
  const tone = isOpen
    ? "bg-emerald-500/15 text-emerald-400 light:text-emerald-700"
    : "bg-purple-500/15 text-purple-300 light:text-purple-700";
  const sizing =
    size === "md"
      ? "gap-1.5 px-3 py-1 text-xs"
      : "gap-1 px-2 py-0.5 text-[11px]";

  return (
    <span
      class={`inline-flex items-center rounded-full font-semibold ${sizing} ${tone}`}
    >
      <Icon
        name={isOpen ? "info" : "check_circle"}
        size={size === "md" ? 14 : 12}
      />
      <span class="capitalize">{state}</span>
    </span>
  );
}
