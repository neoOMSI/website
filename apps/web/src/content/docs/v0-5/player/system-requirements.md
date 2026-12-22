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

The storage figures allow room for neoOMSI, updates and cached files. Allow extra space for OMSI 2, maps, vehicles and [multiplayer downloads](/docs/v0-5/player/multiplayer/).

For **1440p**, start with the recommended hardware and try upscaling if you fall below 60 FPS. [VR](/docs/v0-5/player/controls/#vr) and [triple screens](/docs/v0-5/player/controls/#triple-screens) put more load on the graphics card.

## Other platforms

- **Windows on ARM** uses the Windows 11 ARM64 build.
- **Linux** supports x86-64 and ARM64 with Vulkan 1.2 or newer.
- **macOS 11 or newer** supports Apple silicon (M1 or newer) and Intel Macs with Metal.

Choose the [installer](/docs/v0-5/installer/) for your operating system and processor. Install neoOMSI in a separate folder, then point it to the OMSI 2 folder containing `Omsi.exe`, `maps` and `Vehicles`.

## Getting a steadier frame rate

Start with **Options → Graphics → Quality preset**. Try **Medium** for a balance of detail and performance, or **Low** if you have 4 GB of video memory. Choose the preset before fine-tuning individual settings.

Turn on **Show FPS** under **Graphics → Display**. Drive the same stretch of road in the same bus, camera view and weather. Change one setting at a time and check the spot where the frame rate usually drops.

### Which settings should I lower first?

Look under **Graphics** and **Advanced Graphics** for these settings unless the table gives another location.

| When FPS drops | What to try | What changes |
| :--- | :--- | :--- |
| In the cab, especially with several mirrors visible | Set **Mirror refresh** to **Economy**. With **Upgraded Mirrors**, try **Target mirror refresh** at **20 fps**. | Each mirror draws another view of the road. Less frequent updates save work, but movement in the mirrors looks less smooth. |
| In built-up areas | Try **Object distance** at **750 m** and **Small objects** at **Fewer (faster)**. If needed, lower **View distance** from **900 m** to **600 m**. | The game draws less scenery. You may see buildings and signs appear closer to the bus. |
| At busy junctions | Under **Options → Gameplay → AI Traffic**, try **Unscheduled traffic** at **75%**. | This reduces background traffic without changing the limit on timetabled buses. |
| On sunny routes | Lower **Sun shadow quality** to **Medium** before turning off **Sun shadows**. | Shadows cover less distance and update less often. |
| At night | Try **Lighting quality** at **Medium**, then turn off **Lamp shadows** if needed. | Distant lamps stop lighting the road sooner. With shadows off, street lamps and headlights still light the road. |
| In rain | Set **Puddle reflections** to **Street only**, then **Off** if needed. | *Street only* leaves your bus out of the reflection. *Off* keeps just the sky. |

### If FPS is low everywhere

Try [DLSS or FSR](/docs/v0-5/player/user-guide/#upscaling-dlss-and-fsr) on **Quality**, then **Balanced**. DLSS needs a GeForce RTX card. FSR works on a wider range of cards. If neither is available, choose **Render scale (previous)** under **Upscaling** and try **85%** render scale. Lower settings draw fewer pixels but can make dashboard text and distant signs harder to read.

Without DLSS or FSR, try reducing **Anti-aliasing (MSAA)** from **4×** or **8×** to **2×** to save video memory. For a lighter option, switch MSAA off and set **Post anti-aliasing** to **FXAA**. Fine details may look softer.

If you’re below your frame limit and lowering the resolution barely changes FPS, restore the sharper picture and try the mirror, scenery and traffic settings above.

On **4 GB graphics cards**, neoOMSI already disables ambient occlusion (SSAO), limits MSAA to 2× and caps shadow maps at 2048 pixels.

### Keeping the frame rate steady

If you can hold **30 FPS** but struggle to reach **60 FPS**, try setting both **Frame limit** and **Minimum frame rate** to **30 fps** under **Graphics → Display**. **Frame limit** caps FPS. **Minimum frame rate** tells neoOMSI when to reduce detail automatically.

See [Graphics and frame rate](/docs/v0-5/player/user-guide/#graphics-and-frame-rate) for more settings or [how to report low frame rates](/docs/v0-5/player/troubleshooting/#reporting-low-frame-rates) if the issue persists.
