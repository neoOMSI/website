import { siAndroid, siApple, siLinux } from "simple-icons";
import { Icon } from "./Icon";

const WINDOWS_PATH =
  "M3 3h8.4v8.4H3zM12.6 3H21v8.4h-8.4zM3 12.6h8.4V21H3zM12.6 12.6H21V21h-8.4z";

const BRANDS: [string, string][] = [
  ["windows", WINDOWS_PATH],
  ["mac", siApple.path],
  ["android", siAndroid.path],
  ["linux", siLinux.path],
];

export interface PlatformIconProps {
  build?: string;
  os?: string;
  size?: number;
  className?: string;
}

export function PlatformIcon({
  build,
  os,
  size = 18,
  className,
}: PlatformIconProps) {
  const target = build ?? os;
  const path =
    target && BRANDS.find(([key]) => target.toLowerCase().includes(key))?.[1];
  if (!path) return <Icon name="download" size={size} className={className} />;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      class={className}
      width={size}
      height={size}
      style={{ flex: "none" }}
    >
      <path d={path} />
    </svg>
  );
}

export default PlatformIcon;
