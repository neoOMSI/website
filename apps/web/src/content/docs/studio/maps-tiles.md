---
title: "Maps and tiles"
description: "Create a map, edit information, visit entry points, match edges and bake lightmaps."
---

Open **Change maps → New map** or choose **New map** at startup. Enter a name, check the folder and display name, choose the traffic side and set the starting ground height. Use **Choose OMSI 2** if you need a different installation.

**Create map** opens a grass tile at (0, 0) with a basic traffic group and a bus entry point called **Start**. Select the entry to rename it. The map has no scheduled trips. **Save all** creates the folder and makes the map available in the installed list.

## Name, picture and versions

**Map → Map information** edits the internal name, display name and About text in `global.cfg`. The folder stays in place. Existing `global_*.dsc` translations can override the text. Pick a PNG, BMP or JPEG to create `picture.jpg` on save.

The optional **[neo]** fields live in `global.neo.cfg` beside the native configuration. For example, release 1.2.0 of a map targeting neoOMSI 0.5.0 would use these fields.

```ini
[neo]
map_version=1.2.0
min_neo_version=0.5.0
```

Use **[neo] Map version** to label your map release. In **[neo] Minimum neoOMSI**, include all three version numbers, for example `0.5.0`. **Launch in neoOMSI…** checks the selected game build against that minimum. Clearing a field removes that key. Neither field changes the OMSI file format.

A compatible neoOMSI build shows the map version in the map selector. It checks the minimum game version and any [RealisticPax requirement](../passengers/#check-dependencies-before-sharing) when loading the map, including when hosting or joining a multiplayer session. An older game may ignore the requirements. State the required game build in your download instructions too.

For a temporary change, [create a Chrono event](../chrono/). When you open the base map, Studio checks for [older barrier distances](../objects/#import-barrier-distances) automatically.

## Check native map settings

Open **Map → Map settings…**. Search by name or native tag such as `[mapcam]`. Select a row to see its explanation and units. The format version and next object ID are shown for reference. Studio manages IDs automatically.

Switch a setting to **Enabled** to include it, or **Disabled** to remove its record. **Use default values** fills the selected fields with starting values. Check that any suggested files exist in your installation.

- **Traffic and helpers** control left-hand traffic, rail and dynamic route helpers. Changing the traffic side leaves existing lane directions in place.
- For the **Money system** and **Ticket pack**, use **Choose file…** to select files inside the installation. Check the default depot name and repair time. The default repair time is 10 minutes.
- Set the first and last playable years inclusive. The year offset shifts the map calendar relative to the real year.
- For the starting camera, frame the view you want and choose **Use current view** to copy the target, angles and distance.
- For the stock background image, choose a file, set its size and offsets in metres and turn on **Show image**. If the image is outside the map, Studio stages a local copy. You can preview it before saving a new map. Use [Background references](../roadmaps/) for a temporary tracing guide.
- **+ Season** adds a texture season. Enter the first day and the day immediately after the range. The year starts on day 0. Stock maps use 370 as an end value to cover late December. Where ranges overlap, the first matching one wins.
- **+ Traffic** and **+ Pax** add points to the daily demand curves. Use decimal hours from 0 to 24 and a factor of 1 for normal demand. For example, `7.5` and `1.25` give 125% at 07:30. For a graph, use **Density curves**.
- For listed spline and scenery files, replace a file in its existing slot to keep each index valid.

**World coordinates** changes how Studio interprets the tile grid. Leave this as supplied unless you are correcting the flag on a geographic map. Changing it does not convert a local grid or reposition objects. Reload after saving a change to this flag.

Choose **Apply to pending changes** before switching tools, then **Save all**. Studio updates the edited records in `global.cfg` and preserves unrelated entries.

## Edit traffic and passenger demand

1. Open the base map and choose **Map → Traffic & passenger density**. Choose **Road traffic** for the daily road profile or select a vehicle group for weekday and weekend variations. For **Passengers** or **Pedestrians**, choose **Daily**, **Weekdays**, **Saturday** or **Sunday**.
2. Click the graph to add a point or drag a dot. For an exact value, enter a time such as `12:00`, type the percentage and select **Set point**. A level of 100% means normal demand. Check the group factor as well as the curve.
3. Move **Preview** between midnight and midday. The slider leaves the test clock alone. Choose a different date under **Time & weather** to compare Saturday with Monday. A Chrono preview shows the effective profile for that date.
4. **Apply** stages the changes. Test a trip in [service simulation](../service-simulation/) before **Save all**.

The shared curves live in `global.cfg`. Vehicle groups and day-specific traffic use `unsched_vehgroups.txt` and `unsched_trafficdens.txt`. Studio stores [separate pedestrian and day profiles](../service-simulation/#edit-traffic-and-passenger-density) in `global.neo.cfg` for compatible neoOMSI builds.

## Add or rename a bus entry point

1. Open **Asset library → Objects**. Search for `entrypoint_bus.sco` and select it under **Generic**. Click the map where you want the bus to start. For an existing marker, select it in the viewport or under **On map → Objects**.
2. In the right panel, replace **New entry point** with a name under **Object labels → Entry point name**. For example, use **Apsley Bus Station, Stand C**. Set **Heading** to face along the lane.
3. Finish placing objects. Open **Map → Go to…** to find the new location or choose it under **Map → Launch in neoOMSI…** to test a bus there. Both lists include unsaved entry points.
4. **Save all** writes the marker and its spawn record in `global.cfg` together. If you moved it across a tile boundary, check that the destination tile exists. Studio moves the marker to that tile, keeping its elevation and orientation. If an object there already has the same ID, resolve the clash before saving.

Studio also recognises custom scenery objects that use the `[entrypoint]` tag.

## Check a misplaced spawn

If a bus starts at an old location, open the base map, load the marker’s tile with scenery visible and open **Map → Go to…**. Studio compares loaded markers with their registered spawn positions and rotations. A large difference can leave the actual start some distance from the visible marker.

Check the name, tile and direction first. If the marker is correct, choose **Use marker** beside the warning. This stages a repair. Use **Ctrl + Z** to undo or **Ctrl + Y** to redo. For a fresh start, [launch a bus in neoOMSI](../settings/#test-the-current-map-in-neoomsi) at that entry point. The temporary test map includes pending repairs, moves and rotations. Choose **Save all** when the bus starts in the right place.

## Find or add a tile

- **Map → Go to…** searches entry points and street signs by name or tile filename. Click a result to move there. The list includes new and renamed entry points and hides pending deletions.
- Choose **Map → Add tile** or **+ Add tile** in the explorer. North is up. Click existing tiles to reposition the grid, choose an empty cell, then press **Add tile**. Studio estimates the new ground from neighbouring tiles. Reserved coordinates and existing files stay protected.

## Repair a gap or edit a tile

Choose **Map → Edit current tile** or **Edit** beside a tile in the explorer.

- **Match neighbouring terrain** averages shared edge heights and aligns adjoining corners. Press **Apply**, check the seam at ground level and undo if necessary. Interior samples stay in place. For a slope beyond the seam, use the [terrain brush](../terrain/).
- A height offset raises or lowers the interior in metres and fades towards the edges. An optional searchable tile name goes in `global.neo.cfg`.
- **Create lightmap of this tile** queues a [terrain lightmap](#bake-terrain-lightmaps) for the selected tile.
- **Delete tile** queues removal. **Pending changes → Restore** cancels it. On save, Studio backs up the files, removes entry points and updates tile numbers. Check timetable, repeater and Chrono references if deletion is blocked.

Review all affected tiles before **Save all**, especially after matching edges.

## Bake terrain lightmaps

1. Open **Map → Terrain lightmaps…** on the base map. Choose **Current tile** for the filename shown or **Whole map** to include available tiles beyond the viewport. You can also queue one tile from **Edit current tile**.
2. Check the count under **Pending changes**. **Whole map** includes new tiles and skips tiles marked for deletion and missing files. You can queue individual tiles together. **Clear queue** leaves your other edits and saved files intact.
3. Choose **Save all**. Studio uses the final positions of lamps, attached lights and terrain, including edits made after you queued the tiles. No preliminary save or manual file deletion is needed.

Each tile gets a 256 × 256, 24-bit bitmap alongside its map file. For example, `tile_0_0.map` uses `tile_0_0.map.LM.bmp`. The centre covers that tile and the outer area includes its eight neighbours. If you move a light near an edge, rebuild the neighbouring tiles too. A tile with no contributing lights gets a black bitmap to clear any old glow.

Use **Save copy** to try a rebuild on a separate map. A whole-map bake replaces changed lightmaps, including hand-edited ones. Only installed lamp definitions can contribute. Check the lighting with [Time & weather](../settings/#compare-light-at-different-times) and check the saved result in the simulator. The viewport uses live lighting and brightness can differ from the baked files.

## Set up AI vehicles

Open **Map → AI vehicle list**. The editor reads OMSI 2 groups in `ailists.cfg`. Keep names used by timetable services.

- **+ Group** creates a traffic group. Use **Browse vehicles** and enter a relative weight for each vehicle. A weight of 2 gives twice the relative share of a weight of 1 within that group.
- **+ Depot** starts a scheduled group. Enter its name and HOF. Add **+ Bus type** after the depot and select the bus file. **+ Vehicle** adds a fleet number, registration, livery and optional validity dates in YYYYMMDD format.
- Disable a depot’s bus types and driver list when disabling the depot. Choose **Apply to pending changes** and review before **Save all**.

The editor works with `[aigroup_2]`, `[aigroup_depot]` and `[aigroup_depot_typgroup_2]`. Legacy index-based lists require conversion outside Studio.

## Choose drivers for a depot or line

Open **Map → AI vehicle list…**. Driver lists control the appearance of drivers on scheduled buses.

1. Select an enabled depot and choose **Depot drivers**. Under **Driver model (.hum)**, use **Choose file…** to select a model from `Humans`.
2. Use **+ Driver** to give the depot more choices. Remove unwanted rows and leave at least one valid model in an enabled list.
3. To use different drivers on one line, choose **+ Line drivers**, enter the trip’s public line under **Line number** and choose its models. For example, enter `400` for a trip displaying 400, even when several lines share a timetable file. Edit the existing list to change that line later.
4. Choose **Apply to pending changes**, then **Save all**. The depot list goes into `ailists.cfg`. Line lists go into `global.neo.cfg`.

In neoOMSI, set **Options → Gameplay → AI Traffic → AI Bus Drivers** to **Automatic**. On builds with line overrides, the game looks for a usable driver on the trip’s public line first, then at the depot, then in the map’s `drivers.txt`. A bus can change lines without respawning. Studio saves depot models under `[neo_ai_driver]` in `ailists.cfg` and line overrides in `global.neo.cfg`.
