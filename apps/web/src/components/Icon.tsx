import type { CSSProperties } from "preact";
import { MATERIAL_ICON_PATHS, type MaterialIconName } from "@neoomsi/brand";

export interface IconProps {
  name: MaterialIconName | (string & {});
  size?: number;
  color?: string;
  gradient?: boolean;
  className?: string;
  style?: CSSProperties;
}

const box = (
  size: number,
  color?: string,
  style?: CSSProperties,
): CSSProperties => ({
  width: size,
  height: size,
  flex: "none",
  color,
  ...style,
});

export function Icon({
  name,
  size = 18,
  color,
  gradient = false,
  className,
  style,
}: IconProps) {
  const d = MATERIAL_ICON_PATHS[name];
  if (!d) throw new Error(`Missing icon ${name}`);
  return (
    <svg
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden="true"
      class={className}
      style={box(size, color, style)}
    >
      <path d={d} fill={gradient ? "url(#brand-gradient)" : undefined} />
    </svg>
  );
}

export default Icon;
