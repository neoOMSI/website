---
title: Distribute destination display presets
description: Package route-specific signs for a map, choose matching rules for different bus displays, and ship the artwork and fonts they need.
---

For a livery pack or a design that drivers choose themselves, share a named preset. For a map that should show the right sign when a driver starts a duty, export a map bundle. Both use JSON, but the game loads them from different places. For the editor controls, see [Custom destination displays](/next/player/custom-destination-displays/).

## Share one named design

Save the design with **Presets and tools > Save preset**. Copy its `<name>.json` from `%APPDATA%\neoOMSI\storage\destination-displays` on Windows. On macOS and Linux, open `storage/destination-displays` inside the user data folder listed below. The recipient places it in the same folder, chooses **Load preset** in the editor and selects **Apply**.

| Platform | Default neoOMSI user data folder |
| --- | --- |
| Windows | `%APPDATA%\neoOMSI` |
| macOS | `~/Library/Application Support/neoOMSI` |
| Linux | `$XDG_DATA_HOME/neoOMSI`, or `~/.local/share/neoOMSI` by default |

Artwork is embedded in the saved design. Font files are referenced separately. Include any redistributable custom fonts under the OMSI 2 `Fonts` folder in your package, retaining the TrueType filename or the OMSI font definition and its companion bitmaps. If a font comes from another add-on, list that dependency. Test with the fonts a recipient will actually have.

## Build a map bundle

1. Load the map and open the custom display editor on a representative bus. Under **Route slots > Choose a route or draft slot**, pick the timetable trip for the first direction. Timetable entries show the line, terminus and trip name. HOF destinations appear in the same picker with their numeric codes.
2. Design the sign, then set **Preset compatibility**. Start with **All compatible displays** for the common design. Add a narrower rule if a particular bus folder, display system, or combination of both needs a different layout.
3. Add the return direction and any short workings as separate slots. Use **Duplicate route slot** when reusing a design and give the copy a distinct matching target before saving. Two slots with the same target and compatibility cannot be saved together.
4. Choose **Save all and export bundle**. This saves added or changed slots locally and opens a file dialog for the map bundle. Install the exported file as `display-presets.json` beside the map's `global.cfg`. Ship that file with the map.

For example, a package with its own TrueType font could contain:

```text
OMSI 2/
  maps/Example Map/global.cfg
  maps/Example Map/display-presets.json
  Fonts/ExampleMatrix.ttf
```

**Save all route slots** writes the local bundle to `%APPDATA%\neoOMSI\storage\destination-displays\maps\<map folder>\display-presets.json` on Windows.

Open the folder for your platform, then open your map's folder to find `display-presets.json`.

| Platform | Local route preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays\maps` into the File Explorer address bar. `%AppData%` normally opens `C:\Users\<username>\AppData\Roaming`. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays/maps`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays/maps`. If you set `XDG_DATA_HOME`, use `$XDG_DATA_HOME/neoOMSI/storage/destination-displays/maps`. |

**Load saved design for this route** brings a matching rule back into the editor. **Discard draft** removes an editor slot and keeps previously saved rules.

## How rules match

A **timetable route** rule matches the trip name on the current map. Two buses can use different HOF files, or one can run without a HOF, and both can use this rule. Choose separate trip names for directions that share a public line number. The operational-number field is disabled for a timetable rule because the trip already identifies the service.

A **HOF destination** rule matches the destination code. Enable **Match operational line** to restrict it to a line as well. A blank operational number matches any line serving that code. This number is a matching condition. Changing the number drawn on a page changes the artwork.

During **auto-load**, a matching timetable rule takes precedence over a HOF rule. Within that choice, a bus-folder restriction takes precedence over a system-only restriction. A rule specifying both wins over either alone. A local rule wins a tie with an equally specific map rule. The manual **Load map custom display preset** command gives the map author's matching rule first choice and falls back to local rules if the map has no match.

The version 1 bundle contains a `rules` array. Each rule pairs a portable `design` with a timetable `map_route` or HOF `display_code`, plus optional `route_number`, `system` and `vehicle_folder` restrictions. Outputs are stored by role, such as `front`, `side`, `rear` and `rear_number`. A missing output design can fall back to the front design when adapting to another bus. Export through the editor to preserve embedded media and matching fields. A bundle can hold up to 512 rules and 32 MiB of JSON.

## Check the package as a recipient

Use a clean user profile or a second tester so personal map rules and fonts cannot mask a missing file. Start a fresh drive after installing the bundle. Pick the duty, power the bus, and check the outward and return signs using auto-load. Try the manual map-load command too. If you target several bus families, inspect the smallest side or rear sign for clipped lettering and artwork. For a HOF-independent route, repeat the boarding check with no HOF loaded, using the scheduled line and terminus on the front sign.

If a specific vehicle fails discovery, collect the report from **Presets and tools > Discovery report** or the path in the unsupported-display message. The report identifies the loaded vehicle and display contract. Keep it separate from the preset bundle.
