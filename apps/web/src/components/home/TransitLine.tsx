import { useEffect, useRef } from "preact/hooks";
import { DISCORD } from "@neoomsi/brand";
import { Icon } from "../Icon";
import { docPath, url } from "../../lib/routes";
import { mountLine } from "../../gl/line";

const STOPS = [
  {
    title: "Download",
    text: "Windows, macOS & Linux",
    href: url("/download/"),
    external: false,
  },
  {
    title: "User guide",
    text: "Setup, controls & options",
    href: docPath("USER_GUIDE"),
    external: false,
  },
  {
    title: "Releases",
    text: "Changelogs & builds",
    href: url("/releases/"),
    external: false,
  },
  {
    title: "Discord",
    text: "Community chat & help",
    href: DISCORD,
    external: true,
  },
] as const;

export function TransitLine() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stops = useRef<HTMLElement[]>([]);

  useEffect(() => {
    if (!canvas.current) return;
    const anchors = stops.current.filter(Boolean);
    if (anchors.length !== STOPS.length) return;
    return mountLine(canvas.current, anchors);
  }, []);

  return (
    <div className="relative mt-10 bg-page py-4 sm:mt-12 sm:py-6">
      <canvas
        ref={canvas}
        className="pointer-events-none absolute top-0 left-0"
        aria-hidden="true"
      />
      <ol className="wrap relative grid gap-y-8 py-2 sm:grid-cols-4 sm:gap-x-8 sm:py-0">
        {STOPS.map((stop, i) => (
          <li key={stop.title}>
            <a
              href={stop.href}
              target={stop.external ? "_blank" : undefined}
              rel={stop.external ? "noopener noreferrer" : undefined}
              className="group flex items-start gap-5 rounded-lg focus-visible:outline-offset-4 sm:block"
            >
              <span
                ref={(el) => {
                  if (el) stops.current[i] = el;
                }}
                className="block size-5 shrink-0 sm:mt-4 sm:mb-6"
              />
              <span className="block min-w-0">
                <span className="brand-accent-hover inline-flex items-center gap-1.5 text-[1.15rem] font-semibold text-heading">
                  <span>{stop.title}</span>
                  <Icon
                    name={stop.external ? "open_in_new" : "chevron_right"}
                    size={16}
                    className="opacity-65 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
                <span className="mt-0.5 block text-[15px] text-muted">
                  {stop.text}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default TransitLine;
