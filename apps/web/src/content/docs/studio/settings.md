---
title: "Settings and performance"
description: "Set camera speeds, choose an editing mode and adjust tile loading, lighting and weather. Test pending edits in neoOMSI and find logs."
---

Open **Settings** on the top toolbar. Choose a category on the left or type in **Search settings** to search across categories. Try `camera` to see all three speeds together. Selecting a category clears the search and keeps your pending choices.

Choose **Apply** to save your preferences or **Cancel** to discard the changes. You can safely close Settings while editing a junction.

[![Editor settings with the mode dropdown, placement grid, three camera speed sliders and sidebar reset button](/docs/studio/editor-settings.png)](/docs/studio/editor-settings.png)

## Choose a language

Open **Settings → Editor → Language**. **System default** uses your system language when a matching translation is included in your build. To override it, select a listed language and choose **Apply**. The list shows completion for translations included at build time. Studio falls back to English for missing translations. Map names, stop labels and timetable text keep their original language.

## Choose Easy or Advanced

The toolbar dropdown beside **Undo** shows the active mode. On first use it reads **Easy**. Open it to switch modes, even while working on a timetable. Studio remembers your choice and keeps your pending edits. You can also use **Settings → Editor → Editor mode**, then **Apply**.

- **Easy** guides you through selecting stops and generating services. Choose **More options** to adjust traffic, passenger demand and departure shifts without switching mode.
- **Advanced** adds finer movement, pitch and bank where supported, and stop, road and path IDs in the [route editor](../routes/). Use it in [Generate](../timetable/#how-generate-estimates-the-service) to change traffic, passenger demand or how far the planner can move departures.

## Set camera speeds

In **Settings → Editor**, set each speed in metres per second. Hold the right mouse button and use **WASD** to fly or **Q** and **E** to change height.

| Camera speed | Default | When to use it |
| --- | --- | --- |
| **Normal** | 30 m/s | Move along a street without a modifier. |
| **Shift** | 150 m/s | Hold Shift to cross several tiles quickly. |
| **Alt** | 6 m/s | Hold Alt to approach a kerb or line up a stop. |

For fine work, try **1 m/s** on the Alt slider and click **Apply**. This leaves the other two speeds unchanged. **Ctrl-click** any speed slider to restore its default, then click **Apply**.

For mouse controls, see [Camera](../controls/#camera). To restore the panel layout, see [Set up the editor](../first-map/#set-up-the-editor).

## See more of the map

In **Settings → Surroundings**, start with **Tile area** set to **3 × 3** and **Nearby detail** set to **Scenery**. Turn on **Attached objects and spline rows** and click **Apply** to see nearby junctions, signs and lamps.

**Off** keeps one tile. Presets go from 3 × 3 to 40 × 40. The **Tile area** slider accepts a side length of 1–80 tiles. Even-sized areas reach one tile further west and south. Studio loads nearest tiles first as you fly. Pending edits survive a tile unloading.

- **Terrain** shows adjacent ground. **Roads** adds splines. **Scenery** adds buildings, objects and junctions.
- **Attached objects and spline rows** affects the entire view. Check it if lamps or signs seem to be missing.
- **AI path helpers** shows editor-only paths in ordinary map view. Hidden helpers cannot be selected. **Junction helpers** controls the crossing markers separately.

Studio uploads meshes, textures and sign panels in batches so a street full of signs can load over several frames. When you open a map, **Rendering map** stays visible until the initial view is ready. While you fly, new tiles can appear in stages as their textures finish loading.

In **Settings → Surroundings**, **Object complexity** filters scenery by asset and **Map detail** filters individual placements. Both default to **All**. Try **Low**, **Normal** or **Full** to reduce detail. Hidden objects remain in the map and explorer, but you can’t pick them in the viewport.

## Show or hide route guides

Choose **Tools → Route icons & directions · Hide** to clear floating arrows, direction labels and bus stop icons. Stop cubes and physical signs stay in place. Choose **Route icons & directions · Show** to restore the guides.

If you want the guides visible while editing nearby scenery, open **Tools → Visibility & locks** and choose **Lock** beside **Route icons & directions**. Studio remembers visibility and lock settings locally. They do not change the map.

Use **Tools → AI paths** for vehicle lanes. To hide stop markers on a [roadmap export](../roadmaps/), turn off **Show bus stops** in **Tools → Create roadmap**.

## Balance detail and speed

A **preview limit** message means the nearby tiles reached their budget. Try a smaller area or less detail first. In **Rendering**, the **Texture & geometry budget** ranges from 384 MiB to 8 GiB and defaults to 1 GiB. Allow extra memory for the centre tile, GPU copies and loading buffers.

**Texture resolution** has 64, 128, 256, 512, 1024 and 2024 px options. Start at 128. Use 64 for large overviews and higher values to inspect detailed assets. Changing resolution rebuilds the view and retains the camera and edits. **FXAA** smooths the final frame. **4× MSAA** uses more GPU memory for geometry edges. Choose **Off** to compare.

## Compare light at different times

1. In **Settings → Rendering**, select **neoOMSI Lite** and turn **Sun shadows** on.
2. In **Time & weather**, choose **Afternoon** and **Clear**, then **Apply**. Look at the shadows of buildings, trees and posts across a road.
3. Keep the same camera position and try **Sunset** or **Night**. Turn on **Streetlights after dusk** to check the light around a stop or crossing.
4. If a shadow hides a detail, raise **Exposure** by a few tenths of a stop. **Ctrl-click** the slider to restore automatic exposure.

Change the date with the day, month and year buttons. Studio calculates **Sunrise** and **Sunset** from the date, map coordinates and time zone, including daylight saving where defined. Check the coordinates under **Local time**. Studio uses a fallback location if the map has no position. A dash means the sun does not cross the horizon that day.

Set **Time speed** to **Paused** to hold the time steady or choose a speed and select **Apply**. At **60×**, one real second advances the preview by one minute. Open **Time & weather** again and choose **Paused** when you reach the light you want.

## Preview rain, snow and fog

Choose a weather preset first. Each preset resets cloud cover and visibility. Adjust **Cloud cover** to soften the sun or enable **Distance haze** and set **Visibility** in metres. Ctrl-click the visibility slider to restore the preset. Try **Fog** at a busy junction to check how soon a driver could spot a signal.

- **Rain** adds falling rain and wet reflections on roads. **Precipitation** controls the intensity.
- **Snow** lets you adjust the falling snow and **Snow cover** separately. Turn precipitation down to zero to inspect a snowy road after the weather clears.
- **Seasonal tint → Map** follows the map’s calendar. Choose a season to preview a different colour treatment for foliage and grass. The tint approximates seasonal colours without replacing textures.

**Basic** uses fixed light. On slower GPUs, try turning off **Sun shadows** in Lite first. Weather and lighting leave your map, baked lightmaps and game settings untouched.

## Test the current map in neoOMSI

1. Choose **Map → Launch in neoOMSI…**. Check the neoOMSI executable and OMSI 2 installation folder. Use **Detect** first if you need automatic setup. It resets the launch fields. Use **Browse…** to select each path yourself. Studio remembers the paths after a successful launch.
2. Leave **Vehicle** empty for a free camera, or browse to a `.bus` file under the installation’s `Vehicles` folder.
3. Pick an entry point. If none is available the game chooses the start. The date and time start with your preview values. Changes here apply to this run only. When working with a [Chrono event](../chrono/), choose the date in **Map → Chrono…** first. The launch date must match the open Chrono view. Select **Use preview weather and season** to carry the cloud cover, precipitation, visibility, road wetness and supported season into the game. The game treats snow cover as on or off.
4. Turn on **Traffic, passengers and scheduled services** to test a working service. Choose **Launch**. Studio checks any minimum game version and [RealisticPax requirement](../passengers/#check-dependencies-before-sharing) before starting the game.

A saved map directly under the selected installation’s `maps` folder runs in place if there are no pending edits. For pending edits or a map outside that folder, Studio builds a temporary copy outside the OMSI 2 folder. You can try a new route or test an [entry point](../maps-tiles/#check-a-misplaced-spawn) after moving or turning its marker without pressing **Save all**. Allow space for a copy of the map and keep Studio open until you exit neoOMSI so it can remove the temporary files. Your pending changes stay in the editor. Use **Game logs** in the launch dialog to inspect neoOMSI’s own logs.

A compatible game build loads the temporary map and generated assets first, while keeping your installed content and passenger packs available. Studio detects support automatically. On older builds the temporary folder replaces the usual content folder for that run, so locally installed packs may be missing from the preview.

## Set the recovery interval

In **Settings → Autosave**, choose **Off** or an interval from 1 to 60 minutes and select **Apply**. Studio keeps one recovery file per map outside the map folder. You can also use **Pending changes → Back up now**. [Learn how to recover edits](../first-map/#recover-unsaved-work).

## Storage and diagnostics

Open **Settings → Storage & diagnostics**. Studio keeps its data under `%APPDATA%\neoSTUDIO`. The first run imports missing settings and recovery files from Local AppData and recognised portable installations. It keeps the originals.

- **Saves per map**, **Backup days** and **GiB per map** limit [backup history](../first-map/#restore-a-saved-version). A zero disables that limit. The latest save stays available. **Logs per category** controls how many logs Studio keeps.
- **Clear preview cache** removes generated files. Your maps, settings, library, drafts and backups stay in place. The next preview can take longer.
- **Interface scale** adjusts the size of the editor from 75% to 150%. Choose **Apply** to keep your settings.
- **Preview diagnostics → Save report** creates a local summary of your version, display and storage usage. Folder paths are hidden by default. Select **Include folder paths in reports** only if you want to include them. Preview the report again after changing the checkbox. Use **Open reports** to find the file. Studio does not upload it.

## Logs and Discord

Press **F3** to show frame rate, nearby tile cache usage in MiB and the loaded tile count. For errors, use **Tools → Open log folder**. For a stutter, open **Settings → Storage & diagnostics → Performance**. Match the session date and time in the filenames under `logs` and `perf`.

- `flight frame interval` measures the gap between camera updates while flying.
- `scenery load` and `tile mipmaps` measure background work to load objects and prepare textures. These jobs can run while you move.
- `GPU upload` measures how long Studio spends preparing and submitting data for rendering. It excludes the time the GPU takes to finish drawing.

Compare the same flight with a smaller **Surroundings** area, then try a lower **Texture resolution**. Change one setting at a time. Studio starts a new file when a log exceeds 4 MiB.

**Tools → Discord Rich Presence** shows connection status. Presence starts automatically and shares the current map name for saved maps. Opening the status dialog keeps the session timer running.
