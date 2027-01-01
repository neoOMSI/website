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

Studio records the minimum version for future game enforcement. Clearing a field removes that key. Neither field changes the OMSI file format.

For a temporary change, [create a Chrono event](../chrono/). When you open the base map, Studio checks for [older barrier distances](../objects/#import-barrier-distances) automatically. [Passenger groups](../passengers/) explains what **Require RealisticPax** checks in Studio.

## Check native map settings

Open **Map → Map settings** and choose a setting for an explanation. **Choose file…** lets you select a currency or ticket pack inside the installation. Where the map lists spline or scenery references, replace files in their existing slots to preserve the indices. Check **Map information** for names and versions or **Density curves** for traffic and passenger profiles.

**World coordinates** changes how the map grid is interpreted. Leave this as supplied unless the map already uses geographic coordinates and you are correcting its flag. Changing the flag does not convert a local grid or reposition objects.

Choose **Apply to pending changes** before switching tools, then **Save all**. Reload after changing the coordinate setting.

## Edit traffic and passenger demand

1. Open the base map and choose **Map → Traffic & passenger density**. Choose **Road traffic** or **Passengers** for the shared daily profile. Select a vehicle group for weekday or weekend variations.
2. Click the graph to add a point or drag a dot. For an exact value, enter a time such as `12:00`, type the percentage and select **Set point**. A level of 100% means normal demand. Check the group factor as well as the curve.
3. Move **Preview** between midnight and midday. The slider leaves the test clock alone. Choose a different date under **Time & weather** to compare Saturday with Monday. A Chrono preview shows the effective profile for that date.
4. **Apply** stages the changes. Test a trip in [service simulation](../service-simulation/) before **Save all**.

The shared curves live in `global.cfg`. Vehicle groups and day-specific traffic use `unsched_vehgroups.txt` and `unsched_trafficdens.txt`. The native passenger curve repeats daily. It does not provide separate weekend passenger or pedestrian curves.

## Add or rename a bus entry point

1. Open **Asset library → Objects**. Search for `entrypoint_bus.sco` and select it under **Generic**. Click the map where you want the bus to start. For an existing marker, select it in the viewport or under **On map → Objects**.
2. In the right panel, replace **New entry point** with a name under **Object labels → Entry point name**. For example, use **Apsley Bus Station, Stand C**. Set **Heading** to face along the lane.
3. Finish placing objects. Open **Map → Go to…** to find the new location or choose it under **Map → Launch in neoOMSI…** to test a bus there. Both lists include unsaved entry points.
4. **Save all** writes the marker to its tile and registers the spawn location in `global.cfg`. Renaming an existing marker updates both files too.

Studio also recognises custom scenery objects that use the `[entrypoint]` tag.

## Find or add a tile

- **Map → Go to…** searches entry points and street signs by name or tile filename. Click a result to move there. The list includes new and renamed entry points and hides pending deletions.
- Choose **Map → Add tile** or **+ Add tile** in the explorer. North is up. Click existing tiles to reposition the grid, choose an empty cell, then press **Add tile**. Studio estimates the new ground from neighbouring tiles. Reserved coordinates and existing files stay protected.

## Repair a gap or edit a tile

Choose **Map → Edit current tile** or **Edit** beside a tile in the explorer.

- **Match neighbouring terrain** averages shared edge heights and aligns adjoining corners. Press **Apply**, check the seam at ground level and undo if necessary. Interior samples stay in place. For a slope beyond the seam, use the [terrain brush](../terrain/).
- A height offset raises or lowers the interior in metres and fades towards the edges. An optional searchable tile name goes in `global.neo.cfg`.
- **Create lightmap of this tile** queues a 256 × 256 `.map.LM.bmp`. Studio estimates light from lamps on the tile and its eight neighbours, including attached lights. Check the result at night.
- **Delete tile** queues removal. **Pending changes → Restore** cancels it. On save, Studio backs up the files, removes entry points and updates tile numbers. Check timetable, repeater and Chrono references if deletion is blocked.

Review all affected tiles before **Save all**, especially after matching edges.

## Map settings

Open **Map → Map settings**. Select a row and enable it to include that setting. You can set left-hand traffic, rail and helper flags, money and ticket files, default depot, repair time, years, year offset, starting camera and the stock background image fields. Use **+ Traffic**, **+ Pax** and **+ Season** to add time and density pairs or seasonal day ranges. Disable a row to remove its entry.

Use **Apply to pending changes** before closing the form. Only **Save all** writes the map. The [background reference tool](../roadmaps/) provides temporary tracing guides. Map information, tiles and terrain have separate controls.

## Set up AI vehicles

Open **Map → AI vehicle list**. The editor reads OMSI 2 groups in `ailists.cfg`. Keep names used by timetable services.

- **+ Group** creates a traffic group. Use **Browse vehicles** and enter a relative weight for each vehicle. A weight of 2 gives twice the relative share of a weight of 1 within that group.
- **+ Depot** starts a scheduled group. Enter its name and HOF. Add **+ Bus type** after the depot and select the bus file. **+ Vehicle** adds a fleet number, registration, livery and optional validity dates in YYYYMMDD format.
- Disable a depot’s bus types when disabling the depot. Choose **Apply to pending changes** and review before **Save all**.

The editor works with `[aigroup_2]`, `[aigroup_depot]` and `[aigroup_depot_typgroup_2]`. Legacy index-based lists require conversion outside Studio.
