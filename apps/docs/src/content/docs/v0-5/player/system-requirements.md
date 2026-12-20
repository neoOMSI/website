---
title: System requirements
description: Minimum and recommended PC specifications for neoOMSI 0.5.0 Nightly, supported platforms and graphics settings for smoother driving.
---

You need **an installed copy of OMSI 2**. neoOMSI reads its maps, buses and sounds directly from your OMSI 2 folder. You only need one copy of that content.

## Windows PC requirements

Use these desktop specifications as a guide for **neoOMSI 0.5.0 Nightly** on a single screen. The frame rates are targets. A busy city centre, a detailed bus or a large number of AI vehicles can lower your frame rate.

| Component | Minimum | Recommended |
| :--- | :--- | :--- |
| **Performance target** | 30 FPS at 1080p, Low | 60 FPS at 1080p, High |
| **Operating system** | Windows 10 64-bit | Windows 11 64-bit |
| **Processor** | Intel Core i5-10400 or AMD Ryzen 5 3600 | Intel Core i5-14400F or AMD Ryzen 5 7600X |
| **Memory (RAM)** | 8 GB (estimated) | 16 GB |
| **Graphics card** | NVIDIA GeForce GTX 1650 or AMD Radeon RX 5500 XT | NVIDIA GeForce RTX 5060 Ti or AMD Radeon RX 9060 XT |
| **Video memory (VRAM)** | 4 GB | 8 GB or more |
| **Graphics API** | DirectX 12 or Vulkan | DirectX 12 or Vulkan |
| **Free SSD space** | 5 GB | 10 GB |

The storage figures allow room for neoOMSI, updates and cached files. Allow extra space for OMSI 2, maps, vehicles and [multiplayer downloads](/v0-5/player/multiplayer/).

For **1440p**, start with the recommended hardware and try upscaling if you fall below 60 FPS. [VR](/v0-5/player/controls/#vr) and [triple screens](/v0-5/player/controls/#triple-screens) put more load on the graphics card.

## Other platforms

- **Windows on ARM** uses the Windows 11 ARM64 build.
- **Linux** supports x86-64 and ARM64 with Vulkan 1.2 or newer.
- **macOS 11 or newer** supports Apple silicon (M1 or newer) and Intel Macs with Metal.

Choose the [installer](/v0-5/installer/) for your operating system and processor. Install neoOMSI in a separate folder, then point it to the OMSI 2 folder containing `Omsi.exe`, `maps` and `Vehicles`.

## Getting a steadier frame rate

Start with **Options → Graphics → Quality preset**. Change one setting at a time and drive the same section of your route in the same weather to compare.

- **On a 4 GB graphics card**, try **Low**. When neoOMSI detects 4 GB of dedicated video memory, it automatically disables ambient occlusion (SSAO), limits MSAA to 2× and caps shadow maps at 2048 pixels.
- **If busy junctions slow the game down**, lower **View distance** and **Object distance** to reduce the number of objects the processor has to handle.
- **If lowering the resolution helps**, try [DLSS or FSR](/v0-5/player/user-guide/#upscaling-dlss-and-fsr) or reduce **Render scale**. DLSS needs a GeForce RTX card. FSR works on a wider range of cards.
- **If you want a steady 30 FPS**, set **Minimum frame rate** to **30 fps** so the game knows when to reduce detail. Use **Frame limit** to cap the frame rate.

See [Graphics and frame rate](/v0-5/player/user-guide/#graphics-and-frame-rate) for more settings or [how to report low frame rates](/v0-5/player/troubleshooting/#reporting-low-frame-rates) if the issue persists.
