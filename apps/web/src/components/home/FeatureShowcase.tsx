import { useState } from "preact/hooks";
import berlin from "../../assets/shots/berlin.webp";
import depot from "../../assets/shots/depot.webp";
import desktops from "../../assets/shots/desktops.webp";
import doubleDecker from "../../assets/shots/double-decker.webp";
import driverSeat from "../../assets/shots/driver-seat.webp";
import hero from "../../assets/shots/hero.webp";
import passenger from "../../assets/shots/passenger.webp";
import roundabout from "../../assets/shots/roundabout.webp";
import vehicleBrowser from "../../assets/shots/vehicle-browser.webp";
import { Icon } from "../Icon";

const FEATURES = [
  {
    icon: "speed",
    image: hero,
    title: "No memory crashes",
    text: "64-bit addressing and threaded loading handle dense maps and buses without 4\u00a0GB memory crashes.",
  },
  {
    icon: "route",
    image: doubleDecker,
    title: "Existing maps & buses",
    text: "Directly loads your original OMSI\u00a02 maps, vehicles, timetables, and custom bus scripts.",
  },
  {
    icon: "monitor",
    image: roundabout,
    title: "Modern graphics & upscaling",
    text: "Native DirectX\u00a012, Vulkan, and Metal rendering with DLSS and FSR upscaling on Windows.",
  },
  {
    icon: "headphones",
    image: passenger,
    title: "3D cabin sound",
    text: "Directional acoustics via Steam Audio with engine occlusion and cabin\u00a0reverb.",
  },
  {
    icon: "extension",
    image: driverSeat,
    title: "Safe modding",
    text: "Keep add-ons and repaints in a separate Mods/ folder so original OMSI\u00a02 files stay untouched.",
  },
  {
    icon: "departure_board",
    image: vehicleBrowser,
    position: "0% 50%",
    title: "Built-in vehicle browser",
    text: "Browse maps, routes, timetables, and bus liveries with real-time 3D previews before driving.",
  },
  {
    icon: "install_desktop",
    image: desktops,
    title: "Windows, macOS & Linux",
    text: "Native 64-bit desktop builds across all three systems without DirectX\u00a09 wrappers or Wine.",
  },
  {
    icon: "hub",
    image: depot,
    position: "86% 50%",
    title: "Multiplayer & OpenXR VR",
    text: "Host convoy sessions with dedicated servers, or drive in stereo OpenXR PCVR on Windows.",
  },
  {
    icon: "check_circle",
    image: berlin,
    position: "0% 50%",
    title: "OMSI\u00a02.2.032 parity",
    text: "Subsystems are tested against OMSI\u00a02.2.032 for steering, shifting, schedules, and AI traffic.",
  },
];

export function FeatureShowcase() {
  const [picked, setPicked] = useState(0);
  const feature = FEATURES[picked];

  return (
    <div class="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
      <div class="flex flex-col gap-1">
        {FEATURES.map((entry, index) => {
          const active = index === picked;
          return (
            <button
              key={entry.title}
              type="button"
              aria-pressed={active}
              onClick={() => setPicked(index)}
              class={`flex min-h-13 cursor-pointer items-center gap-3.5 rounded-md px-4 text-left text-[15px] font-medium transition-colors ${
                active ? "bg-active text-white" : "bg-card hover:bg-sunken"
              }`}
            >
              <Icon
                name={entry.icon}
                size={20}
                className={active ? "text-accent" : "text-muted"}
              />
              <span>{entry.title}</span>
            </button>
          );
        })}
      </div>

      <div class="relative flex min-h-[420px] items-end overflow-hidden rounded-xl bg-bar sm:min-h-[500px]">
        {FEATURES.map((entry, index) => (
          <img
            key={entry.title}
            src={entry.image.src}
            width={entry.image.width}
            height={entry.image.height}
            alt=""
            loading="lazy"
            style={{ objectPosition: entry.position }}
            class={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
              index === picked ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div class="absolute inset-x-0 top-[40%] bottom-0 bg-linear-to-b from-transparent to-[#0b0b0b]/92" />
        <div aria-live="polite" class="relative max-w-[620px] p-6 sm:p-8">
          <h3 class="text-[1.75rem] leading-tight text-white">{feature.title}</h3>
          <p class="mt-2 text-[17px] text-[#dadada]">{feature.text}</p>
        </div>
      </div>
    </div>
  );
}

export default FeatureShowcase;
