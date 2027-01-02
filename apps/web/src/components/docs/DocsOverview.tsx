import { useState } from "preact/hooks";
import depot from "../../assets/shots/depot.webp";
import driverSeat from "../../assets/shots/driver-seat.webp";
import installer from "../../assets/shots/installer.webp";
import { Icon } from "../Icon";
import HeadingLink from "./HeadingLink";
import { docHref, type DocGroup, type DocVersion } from "../../lib/docs";

const STARTERS = [
  {
    image: installer,
    position: "object-top",
    title: "Install and set up",
    text: "From the installer to your first trip",
    slug: "installer",
  },
  {
    image: driverSeat,
    position: "object-center",
    title: "Learn the controls",
    text: "Default keys, wheels, and controllers",
    slug: "player/controls",
  },
  {
    image: depot,
    position: "object-[86%_50%]",
    title: "Drive together",
    text: "Host a session or join one",
    slug: "player/multiplayer",
  },
] as const;

const STUDIO_STARTERS = [
  { slug: "first-map", title: "Make your first edit", text: "Work on a copy of an installed map", icon: "folder_open" },
  { slug: "roads", title: "Draw a road", text: "Join bends and place lamp rows", icon: "route" },
  { slug: "traffic-lights", title: "Set up traffic lights", text: "Follow a lane from red to green", icon: "hub" },
] as const;

const sectionId = (label: string) => label.toLowerCase().replace(/ +/g, "-");
const normalize = (text: string) => text.toLowerCase().replace(/\u00a0/g, " ");

export interface DocsOverviewProps {
  version: DocVersion;
  groups: DocGroup[];
}

export function DocsOverview({ version, groups }: DocsOverviewProps) {
  const [query, setQuery] = useState("");
  const term = normalize(query.trim());
  const matches = groups.map((group) => ({
    ...group,
    items: group.items.filter((item) =>
      normalize(`${item.label} ${item.text} ${group.label}`).includes(term),
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <div>
      <label class="search max-w-[620px]">
        <Icon name="search" size={22} />
        <span class="sr-only">Search the guides</span>
        <input
          type="search"
          placeholder="Search the guides"
          value={query}
          onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
        />
      </label>

      {!term && (
        <div class="mt-12 grid gap-4 md:grid-cols-3">
          {(version.id === "studio" ? STUDIO_STARTERS : STARTERS).map((starter) => (
            <a
              key={starter.slug}
              href={docHref(version, starter.slug)}
              class="group relative flex min-h-[250px] items-end overflow-hidden rounded-xl bg-bar"
            >
              {"icon" in starter ? (
                <span class="absolute inset-x-0 top-0 flex h-40 items-center justify-center bg-linear-to-br from-accent/15 to-transparent">
                  <Icon name={starter.icon} size={80} gradient className="transition-transform duration-300 group-hover:scale-110" />
                </span>
              ) : (
                <img
                  src={starter.image.src}
                  width={starter.image.width}
                  height={starter.image.height}
                  alt=""
                  class={`absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${starter.position}`}
                />
              )}
              <span class="absolute inset-0 bg-linear-to-b from-[#0b0b0b]/5 from-25% to-[#0b0b0b]/92" />
              <span class="relative px-6 py-5.5">
                <span class="block text-[1.375rem] leading-snug font-bold text-white">
                  {starter.title}
                </span>
                <span class="mt-1 block text-[15px] text-[#dadada]">
                  {starter.text}
                </span>
              </span>
            </a>
          ))}
        </div>
      )}

      <div class="mt-14 flex flex-col gap-12">
        {matches.map((group) => (
          <section
            key={group.label}
            class="grid gap-x-10 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,4fr)]"
          >
            <h2 id={sectionId(group.label)} class="text-[1.375rem] leading-snug lg:mt-5">
              {group.label}
              <HeadingLink id={sectionId(group.label)} label={group.label} />
            </h2>
            <div class="grid gap-1 md:grid-cols-2">
              {group.items.map((item) => (
                <a
                  key={item.slug}
                  href={docHref(version, item.slug)}
                  class="row flex min-h-18 items-center gap-4 px-4.5 py-2.5"
                >
                  <Icon name={item.icon} size={22} className="text-accent" />
                  <span class="min-w-0">
                    <span class="block font-medium text-heading">
                      {item.label}
                    </span>
                    <span class="block text-sm leading-snug text-muted">
                      {item.text}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        ))}
        {matches.length === 0 && (
          <p class="text-[17px]">
            No guide matches your search. Try a shorter word.
          </p>
        )}
      </div>
    </div>
  );
}

export default DocsOverview;
