export const SITE = "https://neoomsi.com/";
export const DOCS_SITE = "https://docs.neoomsi.com";
export const REPO = "neoOMSI/neoOMSI";
export const DISCORD = "https://discord.gg/neoomsi";

export const OPENOMSI = {
  repo: "https://github.com/openOMSI-Project/openOMSI",
  site: "https://openomsi-project.github.io/openOMSI/",
};

export interface DocEntry {
  file: string;
  path: string;
  title: string;
  source: string;
}

export const DOCS: DocEntry[] = [
  {
    file: "INSTALLER",
    path: "/installer/",
    title: "Installer guide",
    source: "installer.md",
  },
  {
    file: "SYSTEM_REQUIREMENTS",
    path: "/player/system-requirements/",
    title: "System requirements",
    source: "player/system-requirements.md",
  },
  {
    file: "USER_GUIDE",
    path: "/player/user-guide/",
    title: "User guide",
    source: "player/user-guide.md",
  },
  {
    file: "LINUX_CONTROLLER_AXES",
    path: "/player/linux-controller-axes/",
    title: "Linux controller axes",
    source: "player/linux-controller-axes.md",
  },
  {
    file: "COMPATIBILITY",
    path: "/compatibility/",
    title: "Compatibility",
    source: "compatibility.md",
  },
  {
    file: "SERVER",
    path: "/server/",
    title: "Dedicated server",
    source: "server.md",
  },
  {
    file: "HTMLTEXTURE",
    path: "/creators/html-textures/",
    title: "HTML textures",
    source: "creators/html-textures.md",
  },
  {
    file: "TROLLEYBUSES",
    path: "/next/creators/trolleybuses/",
    title: "Trolleybuses",
    source: "creators/trolleybuses.md",
  },
];

export interface Build {
  key: string;
  name: string;
  family: string;
  arch: string;
  note: string;
  os?: string;
  ext?: string;
}

export const PLATFORMS: Build[] = [
  {
    key: "windows-x64",
    name: "Windows",
    family: "Windows",
    arch: "x64",
    note: "Windows 10/11 (64-bit), DX12 or Vulkan",
    os: "windows",
  },
  {
    key: "windows-arm64",
    name: "Windows on ARM",
    family: "Windows",
    arch: "ARM64",
    note: "Windows 11 on ARM",
    os: "windows-arm",
  },
  {
    key: "macos-arm64",
    name: "macOS (Apple silicon)",
    family: "macOS",
    arch: "Apple silicon",
    note: "Apple silicon (M1+), macOS 11+",
    os: "mac",
  },
  {
    key: "macos-x64",
    name: "macOS (Intel)",
    family: "macOS",
    arch: "Intel",
    note: "Intel Mac with Metal, macOS 11+",
    os: "mac-intel",
  },
  {
    key: "linux-x64",
    name: "Linux",
    family: "Linux",
    arch: "x64",
    note: "x86-64 Linux, Vulkan 1.2+",
    os: "linux",
  },
  {
    key: "linux-arm64",
    name: "Linux on ARM",
    family: "Linux",
    arch: "ARM64",
    note: "ARM64 Linux, Vulkan 1.2+",
    os: "linux-arm",
  },
];

export const SERVERS: Build[] = [
  {
    key: "server-windows-x64",
    name: "Server for Windows",
    family: "Windows",
    arch: "x64",
    note: "Headless Windows x64 binary, no GPU required",
  },
  {
    key: "server-windows-arm64",
    name: "Server for Windows on ARM",
    family: "Windows",
    arch: "ARM64",
    note: "Headless binary for Windows ARM64",
  },
  {
    key: "server-linux-x64",
    name: "Server for Linux",
    family: "Linux",
    arch: "x64",
    note: "Headless Linux x64 binary for VPS or dedicated hosts",
  },
  {
    key: "server-linux-arm64",
    name: "Server for Linux on ARM",
    family: "Linux",
    arch: "ARM64",
    note: "Headless Linux ARM64 binary for ARM servers and SBCs",
  },
];
