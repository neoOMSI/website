export const FAQ_TOPICS = [
  "General",
  "Content and mods",
  "Performance and sound",
  "Systems and hardware",
  "Multiplayer and support",
] as const;

export type FaqTopic = (typeof FAQ_TOPICS)[number];

export interface Question {
  q: string;
  a: string;
  topic?: FaqTopic;
  home?: boolean;
}

export const FAQ: Question[] = [
  {
    q: "What is neoOMSI?",
    a: "A free 64-bit engine that runs existing OMSI\u00a02 maps, buses, scripts, and timetables without the original 32-bit memory crashes.",
    topic: "General",
    home: true,
  },
  {
    q: "Is neoOMSI finished?",
    a: "No, it is in active development. Driving, timetables, weather, and standard vehicles work today; edge-case subsystems and add-on compatibility ship in preview updates.",
    topic: "General",
  },
  {
    q: "Is neoOMSI free to download and play?",
    a: "Yes. neoOMSI is free, though you still need your own copy of OMSI\u00a02 for maps, buses, and assets.",
    topic: "General",
  },
  {
    q: "Is the source code publicly available?",
    a: "No, the engine source is private. Releases, issue tracking, and docs live on GitHub, with upstream openOMSI attribution kept in NOTICE.",
    topic: "General",
  },
  {
    q: "Do I need OMSI\u00a02 to play neoOMSI?",
    a: "Yes. neoOMSI ships with no maps, buses, textures, or sounds. Select your OMSI\u00a02 folder (containing maps and Vehicles) in the installer; neoOMSI reads those files without modifying them.",
    topic: "Content and mods",
    home: true,
  },
  {
    q: "Does neoOMSI work with my OMSI\u00a02 maps, buses, and mods?",
    a: "Yes. Standard maps, buses, scripts, repaints, and add-on plugins (DLLs) load directly without conversion. Subsystems are tested against OMSI\u00a02.2.032.",
    topic: "Content and mods",
    home: true,
  },
  {
    q: "Does neoOMSI remove the memory limits of OMSI\u00a02?",
    a: "Yes. OMSI\u00a02 is a 32-bit app capped at 2\u00a0GB (4\u00a0GB patched), causing white textures and out-of-memory crashes. neoOMSI is 64-bit, uses available system RAM, and streams assets across multiple threads.",
    topic: "Performance and sound",
    home: true,
  },
  {
    q: "Which graphics APIs and upscaling methods does neoOMSI use?",
    a: "DirectX\u00a012 and Vulkan on Windows, Metal on macOS, and Vulkan on Linux. Supports NVIDIA DLSS and AMD FSR upscaling, windshield rain refraction, and real-time mirror reflections.",
    topic: "Performance and sound",
  },
  {
    q: "Does neoOMSI support 3D spatial audio?",
    a: "Yes, via Steam Audio. Enabling it in audio settings adds directional 3D audio, cabin engine occlusion, and street/tunnel reverb.",
    topic: "Performance and sound",
  },
  {
    q: "Does neoOMSI support VR?",
    a: "Yes. Windows builds support OpenXR PCVR with stereo rendering, head smoothing, and 3D in-game menus.",
    topic: "Systems and hardware",
  },
  {
    q: "Can I play OMSI\u00a02 on macOS?",
    a: "Yes. Native Apple silicon and Intel builds run on macOS 11+ using Metal.",
    topic: "Systems and hardware",
  },
  {
    q: "Can I play OMSI\u00a02 on Linux?",
    a: "Yes. Native x86-64 and ARM64 Linux builds run directly on Vulkan 1.2+ without Wine or Proton.",
    topic: "Systems and hardware",
  },
  {
    q: "Can I play OMSI\u00a02 on Android or mobile devices?",
    a: "No. neoOMSI only targets desktop OSes and headless dedicated servers.",
    topic: "Systems and hardware",
  },
  {
    q: "Which steering wheels and controllers are supported?",
    a: "Steering wheels, pedals, shifters, and gamepads via DirectInput, Raw Input, and SDL2.",
    topic: "Systems and hardware",
  },
  {
    q: "Does neoOMSI change or overwrite my OMSI\u00a02 installation?",
    a: "No. Your OMSI\u00a02 folder stays read-only. Put add-ons in the Mods/ folder next to neoOMSI or toggle them in the launcher.",
    topic: "Content and mods",
  },
  {
    q: "How do I install mods in neoOMSI?",
    a: "Drop mod folders or .zip archives into Mods/ next to neoOMSI, then enable or reorder them in the launcher's Mods tab.",
    topic: "Content and mods",
  },
  {
    q: "Does neoOMSI support multiplayer?",
    a: "Yes, with synced vehicles, passengers, and AI traffic. Headless dedicated server binaries ship for Windows and Linux (x64 and ARM64) with no GPU required.",
    topic: "Multiplayer and support",
  },
  {
    q: "What is the difference between neoOMSI and openOMSI?",
    a: "Both rewrite OMSI\u00a02 in Rust, run by separate teams. openOMSI is AGPL open source and explores Android builds, PBR lighting, and new plugin formats. neoOMSI is closed source and focuses on desktop OMSI\u00a02.2.032 parity, Steam Audio, DLSS/FSR, OpenXR VR, and dedicated servers.",
    topic: "General",
    home: true,
  },
  {
    q: "Is neoOMSI affiliated with MR Software or Aerosoft?",
    a: "No. neoOMSI is independent, unaffiliated with MR Software or Aerosoft, and distributes no original game assets.",
    topic: "General",
  },
  {
    q: "How do I report a bug in neoOMSI?",
    a: "Open an issue on GitHub with your neoOMSI version, OS, GPU, map/bus, reproduction steps, and how it differs from OMSI\u00a02.2.032.",
    topic: "Multiplayer and support",
  },
];

export const HOME_FAQ = FAQ.filter((f) => f.home);

export const OPENOMSI_FAQ: Question[] = [
  {
    q: "How do neoOMSI and openOMSI differ in focus?",
    a: "openOMSI targets Android builds, PBR lighting, and new plugin formats under AGPL. neoOMSI focuses on desktop OMSI\u00a02.2.032 parity, Steam Audio, DLSS/FSR, OpenXR VR, and standalone dedicated servers.",
  },
  {
    q: "Why are there two separate projects?",
    a: "neoOMSI forked from an early version of openOMSI and diverged into a separate engine with its own roadmap.",
  },
  {
    q: "Can I run both on the same computer?",
    a: "Yes. Install neoOMSI into its own folder and point both to the same OMSI\u00a02 folder; neither alters your base files.",
  },
  {
    q: "Can I use the same maps and buses in both?",
    a: "Yes. Both read standard OMSI\u00a02 files. Keep neoOMSI-specific add-ons in its Mods/ folder.",
  },
  {
    q: "Are multiplayer sessions compatible?",
    a: "No. Both engines use incompatible network protocols; all players must run the same engine.",
  },
  {
    q: "Does neoOMSI still take code from openOMSI?",
    a: "No. The codebases are developed separately. Upstream attribution remains in NOTICE.",
  },
];
