---
title: "Map Creators"
description: "Prepare OBJ and FBX scenery, set up drivers by depot and line, test map requirements and distribute destination signs."
---

## Edit a map with neoSTUDIO

Follow the [neoSTUDIO manual](/docs/studio/) to [open a working copy](/docs/studio/first-map/), [set map requirements](/docs/studio/maps-tiles/#name-picture-and-versions) and [try pending changes in the game](/docs/studio/settings/#test-the-current-map-in-neoomsi). Share the map with its [required assets](/docs/studio/map-bundler/).

## OBJ and FBX scenery

**Players do not need neoSTUDIO.** Install the map and its scenery folders, keeping the supplied paths intact. If an object is missing, check that you have its `.sco` definition, mesh and textures.

For map creators, OBJ and FBX are source formats for static objects. neoOMSI loads a scenery definition (`.sco`) that references an O3D or supported DirectX `.x` mesh. A raw `.obj` or `.fbx` file cannot be used directly in the tile or under `[mesh]`. See [vehicle mesh support](/docs/v0-5/compatibility/#obj-and-fbx-support) if you’re building a driveable bus.

### Create a scenery object without Studio

1. Open your OBJ or FBX in a modelling tool with an OMSI O3D exporter. Export the static mesh as `Shelter.o3d` and put it in `Sceneryobjects/Example/model/`. Put its texture images in `Sceneryobjects/Example/texture/`.
2. Create `Sceneryobjects/Example/Shelter.sco`. This example creates a fixed shelter with collision disabled.

```ini
[groups]
1
Example
[friendlyname]
Shelter
[fixed]
[nocollision]
[mesh]
Shelter.o3d
```

3. Place `Shelter.sco` in your map editor. Save the map and check the scale, orientation and textures in neoOMSI. When sharing the map, include the complete `Sceneryobjects/Example/` folder if you have permission to distribute it.

Alternatively, [import the OBJ or FBX in neoSTUDIO](/docs/studio/objects/#import-an-obj-or-fbx) to generate the definition, mesh and textures together.

## Assign drivers to AI bus depots

Use `[neo_ai_driver]` in your map's `ailists.cfg` to give a depot its own set of driver figures. This neoOMSI extension applies to timetable AI buses assigned to that depot.

### Add the driver list

1. Open `maps\Your Map\ailists.cfg` and find the depot's `[aigroup_depot]` entry.
2. Add a `[neo_ai_driver]` block inside that depot's section, after the last vehicle list's `[end]` and before the next AI group. The block belongs to the most recently declared group.
3. List one `.hum` file per line, using paths relative to the installed content root, starting with `Humans\`. Close the list with its own `[end]`. Replace the example paths with figures installed by your players.

```ini
[aigroup_depot]
North Depot
Example Map

[aigroup_depot_typgroup_2]
Vehicles\Example Bus\example.bus
1001
[end]

[neo_ai_driver]
Humans\Example Drivers\driver_01.hum
Humans\Example Drivers\driver_02.hum
[end]
```

Keep your existing fleet and timetable assignments. Add a separate block for each depot that needs its own figures.

### Test the assignment

Set **Options → Gameplay → AI Traffic → AI Bus Drivers** to **Automatic**, load the map, and check a timetable bus from the depot you edited. A specific figure or a Random option in that setting takes priority when it can supply a driver.

If the map has [line drivers](/docs/studio/maps-tiles/#choose-drivers-for-a-depot-or-line), **Automatic** checks the trip’s public line first. Studio saves those lists as `route_drivers_v1` in `global.neo.cfg`. A bus can pick up a line assignment when it starts a passenger trip after a depot run.

neoOMSI skips missing or unloadable figures and falls back to the depot list, then the map’s `drivers.txt`. Keep that file for the usual map-wide fallback and for OMSI 2, which uses its existing driver selection.

### Change drivers for a Chrono event

Add a `[neo_ai_driver]` block under the matching depot in the event's `ailists_#upd.cfg` or `ailists.cfg`. A non-empty list replaces that depot's base driver list during the event. A Chrono depot entry with no driver list keeps the base list.

## Ship destination signs with a map

Place an exported `display-presets.json` beside your map's `global.cfg` to supply signs for its timetable routes. For bundle layout, matching rules and font dependencies, see [Distribute destination display presets](/docs/v0-5/creators/destination-display-presets/).
