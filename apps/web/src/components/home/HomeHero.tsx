import { useEffect, useState } from "preact/hooks";
import type { Build } from "@neoomsi/brand";
import driver from "../../assets/shots/driver.webp";
import hero from "../../assets/shots/hero.webp";
import passenger from "../../assets/shots/passenger.webp";
import { Icon } from "../Icon";
import { PlatformIcon } from "../PlatformIcon";
import { detectVisitorDesktopFamily } from "../../lib/platform";
import { url } from "../../lib/routes";

const VIEWS = [
  {
    label: "Outside",
    image: hero,
    alt: "A Setra bus turning at a junction in evening light",
    position: "object-[51%_100%] md:object-[30%_100%]",
  },
  {
    label: "Driver",
    image: driver,
    alt: "Driver view over the dashboard at a parking lot",
    position: "object-center",
  },
  {
    label: "Passenger",
    image: passenger,
    alt: "Passenger view inside a bus at dusk",
    position: "object-center",
  },
] as const;

export function HomeHero() {
  const [view, setView] = useState(0);
  const [build, setBuild] = useState<Build | undefined>(undefined);

  useEffect(() => {
    setBuild(detectVisitorDesktopFamily());
  }, []);

  return (
    <section class="relative h-[min(900px,calc(100svh-4rem))] min-h-[640px] overflow-hidden bg-bar">
      {VIEWS.map((entry, index) => (
        <img
          key={entry.label}
          src={entry.image.src}
          width={entry.image.width}
          height={entry.image.height}
          alt={entry.alt}
          aria-hidden={index !== view}
          loading={index === 0 ? "eager" : "lazy"}
          fetchpriority={index === 0 ? "high" : "low"}
          class={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${entry.position} ${
            index === view ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div class="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_13_18/0.8),rgb(11_13_18/0.56)_30%,rgb(11_13_18/0)_54%,rgb(18_18_20/0)_78%,var(--page))]" />

      <div class="relative flex h-full flex-col justify-between gap-6 px-5 pt-12 pb-9 sm:px-8 md:pt-16 lg:px-14">
        <div>
          <h1 class="text-[clamp(2.375rem,4.9vw,4.375rem)] leading-[1.04] tracking-[-0.025em] text-white">
            OMSI&nbsp;2, rebuilt for 64-bit systems.
          </h1>
          <div class="title-bar" />
          <p class="max-w-[500px] text-lg text-[#f0f0f0]">
            Run your existing OMSI&nbsp;2 maps, buses, scripts, and mods
            natively, without the 4&nbsp;GB memory limit.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-x-5.5 gap-y-3.5">
            <a class="btn btn-large gap-2.5" href={url("/download/")}>
              <PlatformIcon build={build?.key} size={20} />
              <span>
                {build ? `Get the installer for ${build.family}` : "Get the installer"}
              </span>
            </a>
            <a
              class="hidden min-h-11 items-center gap-1 font-medium text-white sm:inline-flex underline underline-offset-4"
              href={url("/docs/")}
            >
              Read the docs
              <Icon name="chevron_right" size={18} />
            </a>
          </div>
        </div>

        <div class="pills self-end" role="group" aria-label="View">
          {VIEWS.map((entry, index) => (
            <button
              key={entry.label}
              type="button"
              class="pill"
              aria-pressed={index === view}
              onClick={() => setView(index)}
            >
              {entry.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeHero;
