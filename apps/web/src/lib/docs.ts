import { url } from "./routes";

export interface DocItem {
  slug: string;
  label: string;
  icon: string;
  text: string;
}

export interface DocGroup {
  label: string;
  items: DocItem[];
}

export interface DocVersion {
  id: string;
  label: string;
  redirect: "same-page" | "root";
  preview?: boolean;
}

export const STABLE_VERSION: DocVersion = {
  id: "",
  label: "0.4.0 Stable",
  redirect: "same-page",
};

export const DOC_VERSIONS: DocVersion[] = [
  { id: "v0-5", label: "0.5.0 Nightly", redirect: "same-page" },
  STABLE_VERSION,
  { id: "v0-3", label: "0.3.0 (archive)", redirect: "root" },
  { id: "studio", label: "neoSTUDIO (WIP)", redirect: "root", preview: true },
];

// Preview guides are shared by direct link with testers.
export function visibleVersions(current: DocVersion): DocVersion[] {
  return DOC_VERSIONS.filter((entry) => !entry.preview || entry.id === current.id);
}

export const DOC_GROUPS: DocGroup[] = [
  {
    label: "Players",
    items: [
      {
        slug: "player/system-requirements",
        label: "System requirements",
        icon: "monitor",
        text: "PC hardware, supported platforms, and performance tips.",
      },
      {
        slug: "installer",
        label: "Installer guide",
        icon: "install_desktop",
        text: "Install, update, repair, or uninstall neoOMSI.",
      },
      {
        slug: "player/user-guide",
        label: "User guide",
        icon: "description",
        text: "First start, graphics and upscaling, and mods.",
      },
      {
        slug: "player/controls",
        label: "Controls",
        icon: "keyboard",
        text: "All default keys, controllers, head tracking, and VR.",
      },
      {
        slug: "player/options",
        label: "Options and features",
        icon: "settings",
        text: "Gameplay, updates, driver profiles, map, and photography mode.",
      },
      {
        slug: "player/custom-destination-displays",
        label: "Custom destination displays",
        icon: "departure_board",
        text: "Two-line rear signs, scrolling icons, and presets.",
      },
      {
        slug: "player/passengers",
        label: "Passengers",
        icon: "group",
        text: "How passengers choose stops, wait, and board.",
      },
      {
        slug: "player/multiplayer",
        label: "Multiplayer",
        icon: "hub",
        text: "Host or join a session, share maps, and use voice chat.",
      },
      {
        slug: "player/command-line",
        label: "Command-line options",
        icon: "terminal",
        text: "Launch flags and environment variables.",
      },
      {
        slug: "player/troubleshooting",
        label: "Troubleshooting",
        icon: "construction",
        text: "Log files, bug reports, and common startup errors.",
      },
      {
        slug: "player/linux-controller-axes",
        label: "Linux controller axes",
        icon: "gamepad",
        text: "Axis modes and force feedback on Linux.",
      },
    ],
  },
  {
    label: "Server owners",
    items: [
      {
        slug: "server",
        label: "Dedicated server",
        icon: "dns",
        text: "Run a headless server and configure ports and sessions.",
      },
    ],
  },
  {
    label: "Content creators",
    items: [
      {
        slug: "creators/destination-display-presets",
        label: "Destination display presets",
        icon: "departure_board",
        text: "Package route-specific signs for a map.",
      },
      {
        slug: "creators/wheelchairs-and-strollers",
        label: "Wheelchairs and strollers",
        icon: "airline_seat_recline_normal",
        text: "Set up ramps, bays, and doors for accessible boarding.",
      },
      {
        slug: "creators/map-creators",
        label: "Map creators",
        icon: "route",
        text: "Assign AI bus drivers by depot.",
      },
      {
        slug: "creators/html-textures",
        label: "HTML textures",
        icon: "display_settings",
        text: "Build displays with HTML, CSS, and JavaScript.",
      },
      {
        slug: "creators/trams",
        label: "Trams",
        icon: "commute",
        text: "Pantographs, overhead wires, and voltages.",
      },
      {
        slug: "creators/spotlight-cookies",
        label: "Beam cookie headlamps",
        icon: "flashlight_on",
        text: "Headlamps with custom beam patterns.",
      },
      {
        slug: "creators/trolleybuses",
        label: "Trolleybuses",
        icon: "directions_bus",
        text: "TrolleyGrid buses, wires, and switches.",
      },
      {
        slug: "creators/shared-assets",
        label: "Shared assets",
        icon: "folder_open",
        text: "Reuse files from other content packs.",
      },
      {
        slug: "creators/ticket-functions",
        label: "Ticket validator events",
        icon: "receipt_long",
        text: "React to validated tickets in scripts.",
      },
      {
        slug: "creators/lua-plugins",
        label: "Lua plugins",
        icon: "extension",
        text: "Events, timers, duties, and vehicle variables.",
      },
    ],
  },
  {
    label: "Compatibility",
    items: [
      {
        slug: "compatibility",
        label: "OMSI\u00a02 compatibility",
        icon: "check_circle",
        text: "What neoOMSI reproduces and how to report a mismatch.",
      },
    ],
  },
];

const STUDIO_GROUPS: DocGroup[] = [
  {
    label: "Getting started",
    items: [
      {
        slug: "first-map",
        label: "Your first edit",
        icon: "monitor",
        text: "Open an OMSI 2 map, save a copy, undo changes and recover backups.",
      },
      {
        slug: "controls",
        label: "Controls and copying",
        icon: "keyboard",
        text: "Use Top down, Fit tile and keyboard shortcuts to navigate, move and copy scenery.",
      },
      {
        slug: "maps-tiles",
        label: "Maps and tiles",
        icon: "folder_open",
        text: "Create a map, edit information, visit entry points, match edges and bake lightmaps.",
      },
      {
        slug: "chrono",
        label: "Chrono events",
        icon: "schedule",
        text: "Preview dated events and create temporary closures, diversions and service changes.",
      },
      {
        slug: "settings",
        label: "Settings and performance",
        icon: "settings",
        text: "Set camera speeds, choose Easy or Advanced and adjust tile loading, rendering and weather.",
      }
    ],
  },
  {
    label: "Building the map",
    items: [
      {
        slug: "objects",
        label: "Scenery and assets",
        icon: "construction",
        text: "Place scenery with Object line and Asset spray, replace models, edit labels and find missing assets.",
      },
      {
        slug: "attachments",
        label: "Modular bus stops and attachments",
        icon: "directions_bus",
        text: "Build bus stops and attach scenery to objects or splines across tiles.",
      },
      {
        slug: "roads",
        label: "Roads and splines",
        icon: "route",
        text: "Draw roads, follow kerbs with double yellows, add centre lines and place streetlights.",
      },
      {
        slug: "spline-creator",
        label: "Spline creator",
        icon: "construction",
        text: "Trace a road or paved area from a photo and add textures, kerbs and paths.",
      },
      {
        slug: "terrain",
        label: "Terrain and textures",
        icon: "extension",
        text: "Sculpt hills, align to roads and paint ground layers.",
      },
      {
        slug: "real-world",
        label: "Real-world roads and terrain",
        icon: "route",
        text: "Check a location, import OpenStreetMap roads and preview elevation data.",
      }
    ],
  },
  {
    label: "Traffic",
    items: [
      {
        slug: "ai-paths",
        label: "AI paths and traffic rules",
        icon: "commute",
        text: "Draw vehicle, pedestrian and rail paths. Set speed, access and traffic density.",
      },
      {
        slug: "traffic-lights",
        label: "Smart traffic lights",
        icon: "hub",
        text: "Build a junction, link signal heads to lanes and edit phases.",
      },
      {
        slug: "simulation",
        label: "Testing a junction",
        icon: "gamepad",
        text: "Run AI traffic simulation, read the timeline and troubleshoot detectors.",
      }
    ],
  },
  {
    label: "Services and exports",
    items: [
      {
        slug: "routes",
        label: "Routes and bus stops",
        icon: "departure_board",
        text: "Create routes, retrace junctions and replace stop cubes on selected trips.",
      },
      {
        slug: "passengers",
        label: "Passenger groups and waiting positions",
        icon: "departure_board",
        text: "Inspect seats and standing spaces, organise passenger models and review dependencies.",
      },
      {
        slug: "timetable",
        label: "Timetables and duties",
        icon: "schedule",
        text: "Generate departures, assign vehicles and drivers and check conflicts.",
      },
      {
        slug: "service-simulation",
        label: "Test a bus service",
        icon: "directions_bus",
        text: "Test a trip or working, preview an installed bus and diagnose detours.",
      },
      {
        slug: "hof",
        label: "HOF editor",
        icon: "description",
        text: "Build a depot from trips, review codes and test destinations.",
      },
      {
        slug: "displays",
        label: "Custom displays",
        icon: "display_settings",
        text: "Preview bus panels and export or import destination presets.",
      },
      {
        slug: "roadmaps",
        label: "Roadmaps and OpenStreetMap",
        icon: "description",
        text: "Export maps with optional bus stop markers and load an OSM reference.",
      },
      {
        slug: "map-bundler",
        label: "Map bundler",
        icon: "folder_open",
        text: "Package a map or expansion as a verified ZIP and review its dependencies.",
      }
    ],
  }
];

export function parseDocId(id: string): { version: DocVersion; slug: string } {
  const version = DOC_VERSIONS.find(
    (entry) => entry.id && id.startsWith(`${entry.id}/`),
  );
  return version
    ? { version, slug: id.slice(version.id.length + 1) }
    : { version: STABLE_VERSION, slug: id };
}

const docId = (version: DocVersion, slug: string) =>
  [version.id, slug].filter(Boolean).join("/");

export function docHref(version: DocVersion, slug = ""): string {
  const id = docId(version, slug);
  return url(id ? `/docs/${id}/` : "/docs/");
}

export function versionHref(
  target: DocVersion,
  slug: string,
  ids: string[],
): string {
  const samePage =
    target.redirect === "same-page" && ids.includes(docId(target, slug));
  return docHref(target, samePage ? slug : "");
}

export function docGroups(version: DocVersion, ids: string[]): DocGroup[] {
  const groups = version.id === "studio" ? STUDIO_GROUPS : DOC_GROUPS;
  return groups.map((group) => ({
    ...group,
    items: group.items.filter((item) => ids.includes(docId(version, item.slug))),
  })).filter((group) => group.items.length > 0);
}

const cells = (row: string) =>
  [...row.matchAll(/<t[hd](?:\s[^>]*)?>([\s\S]*?)<\/t[hd]>/g)].map((m) => m[1].trim());

function keyCombo(html: string): string {
  return html.replace(/<code>(.*?)<\/code>/g, (_, combo: string) =>
    combo
      .split(" + ")
      .map((key) => `<kbd>${key}</kbd>`)
      .join("<span>+</span>"),
  );
}

function keyRow([action, key]: string[]): string {
  const hold = key.includes("(hold)")
    ? '<span class="keys-hold">Hold</span>'
    : "";
  const combo = keyCombo(key.replace(/\s*\(hold\)/g, ""));
  return `<li><span class="keys-action">${action}</span>${hold}<span class="keys-combo">${combo}</span></li>`;
}

export function formatDocTables(html: string): string {
  return html.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    const [head, ...rows] = [...table.matchAll(/<tr>[\s\S]*?<\/tr>/g)].map((m) =>
      cells(m[0]),
    );
    if (head.length === 2 && head[0] === "Action" && head[1] === "Key") {
      return `<ul class="keys">${rows.map(keyRow).join("")}</ul>`;
    }
    return `<div class="table-scroll">${table}</div>`;
  });
}
