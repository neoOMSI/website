---
title: "Settings and performance"
description: "Adjust tile loading, lighting and weather. Test pending map edits in neoOMSI, find logs and manage Discord status."
---

For a first visit, choose **Settings → Surroundings**, set **3 × 3**, **Scenery** and **Show** for attached objects, then **Apply**. This loads nearby junctions, signs and lamps as well as roads.

## Choose Easy or Advanced

Select **Easy** or **Advanced** on the top toolbar, including while the timetable editor is open. You can also use **Settings → Surroundings → Editor mode** and choose **Apply**. Studio remembers the mode locally for future sessions. Switching keeps your pending edits and timetable values.

- **Easy** guides you through selecting stops and generating services. Choose **More options** to adjust traffic, passenger demand and departure shifts without switching mode.
- **Advanced** adds finer movement, pitch and bank where supported, and stop, road and path IDs in the [route editor](../routes/). Use it in [Generate](../timetable/#how-generate-estimates-the-service) to change traffic, passenger demand or how far the planner can move departures.

## See more of the map

**Off** keeps one tile. Presets go from 3 × 3 to 40 × 40. **Custom** accepts a side length of 1–80 tiles. Even-sized areas reach one tile further west and south. Studio loads nearest tiles first as you fly. Pending edits survive a tile unloading.

- **Terrain** shows adjacent ground. **Roads** adds splines. **Scenery** adds buildings, objects and junctions.
- **Attached objects and spline rows** affects the entire view. Check it if lamps or signs seem to be missing.
- **AI path helpers** shows editor-only paths in ordinary map view. Hidden helpers cannot be selected. **Junction helpers** controls the crossing markers separately.

Studio uploads meshes, textures and sign panels in batches so a street full of signs can load over several frames. When you open a map, **Rendering map** stays visible until the initial view is ready. While you fly, new tiles can appear in stages as their textures finish loading.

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
3. Keep the same camera position and try **Sunset** or **Night**. Turn on **Preview streetlights after dusk** to check the light around a stop or crossing.
4. If a shadow hides a detail, raise **Exposure** by a few tenths of a stop. **Reset** restores automatic exposure.

Change the date with the day, month and year buttons. Studio calculates **Sunrise** and **Sunset** from the date, map coordinates and time zone, including daylight saving where defined. Check the coordinates shown below the date. Studio uses a fallback location if the map has no position. A dash means the sun does not cross the horizon that day.

Use **Paused** to hold the time steady or choose a speed and select **Apply**. At **60×**, one real second advances the preview by one minute. Open **Time & weather** again and choose **Paused** when you reach the light you want.

## Preview rain, snow and fog

Choose a weather preset first. Each preset resets cloud cover and visibility. Adjust **Cloud cover** to soften the sun or enable **Distance haze** and set the visibility in metres. Try **Fog** at a busy junction to check how soon a driver could spot a signal.

- **Rain** adds falling rain and wet reflections on roads. **Precipitation** controls the intensity.
- **Snow** lets you adjust the falling snow and **Snow cover** separately. Turn precipitation down to zero to inspect a snowy road after the weather clears.
- **Seasonal tint → Map** follows the map’s calendar. Choose a season to preview a different colour treatment for foliage and grass. The tint approximates seasonal colours without replacing textures.

**Basic** uses fixed light. On slower GPUs, try turning off **Sun shadows** in Lite first. Weather and lighting leave your map, baked lightmaps and game settings untouched.

## Test the current map in neoOMSI

1. Choose **Map → Launch in neoOMSI…**. Check the neoOMSI executable and OMSI 2 installation folder. Use **Detect** to try automatic setup again or **Browse…** to select each path yourself. Studio remembers the paths after a successful launch.
2. Leave **Vehicle** empty for a free camera, or browse to a `.bus` file under the installation’s `Vehicles` folder.
3. Pick an entry point. If none is available the game chooses the start. The date and time start with your preview values. Change them here for this run only. Select **Use preview weather and season** to carry the cloud cover, precipitation, visibility, road wetness and supported season into the game. The game treats snow cover as on or off.
4. Turn on **Traffic, passengers and scheduled services** to test a working service. Choose **Launch**. If the map sets a minimum neoOMSI version, Studio checks the selected game build first.

With pending edits, Studio builds a temporary copy outside the OMSI 2 folder. You can try a new route or inspect a change without pressing **Save all**. Allow space for a copy of the map and keep Studio open until you exit neoOMSI so it can remove the temporary files. Your pending changes stay in the editor. Use **Game logs** in the launch dialog to inspect neoOMSI’s own logs.

## Set the recovery interval

In **Settings → Autosave**, choose **Off** or an interval from 1 to 60 minutes and select **Apply**. Studio keeps one recovery file per map outside the map folder. You can also use **Pending changes → Back up now**. [Learn how to recover edits](../first-map/#recover-unsaved-work).

## Storage and diagnostics

Open **Settings → Storage & diagnostics**. Studio keeps its data under `%APPDATA%\neoSTUDIO`. The first run imports missing settings and recovery files from Local AppData and recognised portable installations. It keeps the originals.

- **Saves per map**, **Backup days** and **GiB per map** limit [backup history](../first-map/#restore-a-saved-version). A zero disables that limit. The latest save stays available. **Logs per category** controls how many logs Studio keeps.
- **Clear preview cache** removes generated files. Your maps, settings, library, drafts and backups stay in place. The next preview can take longer.
- **Interface scale** adjusts the size of the editor from 75% to 150%. Choose **Apply** to keep your settings.
- **Preview diagnostics → Save report** creates a local summary of your version, display and storage usage. Folder paths are hidden by default. Select **Include local folder paths in this report** only if you want to include them. Preview the report again after changing the checkbox. Use **Reports** to find the file. Studio does not upload it.

## Logs and Discord

Press **F3** to show frame rate, nearby tile cache usage in MiB and the loaded tile count. For errors, use **Tools → Open log folder**. For a stutter, open **Settings → Storage & diagnostics → Performance**. Match the session date and time in the filenames under `logs` and `perf`.

- `flight frame interval` measures the gap between camera updates while flying.
- `scenery load` and `tile mipmaps` measure background work to load objects and prepare textures. These jobs can run while you move.
- `GPU upload` measures how long Studio spends preparing and submitting data for rendering. It excludes the time the GPU takes to finish drawing.

Compare the same flight with a smaller **Surroundings** area, then try a lower **Texture resolution**. Change one setting at a time. Studio starts a new file when a log exceeds 4 MiB.

**Tools → Discord Rich Presence** shows connection status. Presence starts automatically and shares the current map name for saved maps. Opening the status dialog keeps the session timer running.
