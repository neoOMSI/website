---
title: Distribute destination display presets
description: Package route-specific signs for a map, choose matching rules for different bus displays, and ship the artwork and fonts they need.
---

For a livery pack or a design that drivers choose themselves, share a named preset. For a map that should show the right sign when a driver starts a duty, export a map bundle. Both use JSON, but the game loads them from different places. For the editor controls, see [Custom destination displays](/next/player/custom-destination-displays/).

## Share one named design

1. Create the sign on a supported bus. For example, set the route number to `99` and the destination lettering to `Adstow Bay`. Under **Presets and tools > Save preset**, enter `99 Adstow Bay` and save. The filename is `99 Adstow Bay.json`.
2. Open the named preset folder below and copy **that JSON file** into your download or add-on ZIP. The artwork is embedded. If you used a custom font, include its redistributable `.ttf` or OMSI `.oft` and companion bitmaps for installation under `OMSI 2/Fonts`. List any separately licensed font as a dependency.
3. Tell the recipient to extract `99 Adstow Bay.json` **directly into their own named preset folder**. They can create the folder if needed. The picker reads JSON files at this level only, so keeping the file inside a ZIP or an extra pack subfolder will hide it from the list.
4. In single player, open **Alt > Custom destination display > Presets and tools > Load preset**, choose **99 Adstow Bay**, then **Apply**. Switch on the bus electrics to see the sign.

| Platform | Named preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays` into File Explorer. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays`, or `$XDG_DATA_HOME/neoOMSI/storage/destination-displays` if configured. |

For example, with a Windows profile called `Tyler`, the saved file would normally be:

```text
C:\Users\Tyler\AppData\Roaming\neoOMSI\storage\destination-displays\99 Adstow Bay.json
```

The filename is the name shown in the picker. Naming a design after a route does not assign it to that service. To have the game select a design automatically when a driver starts a duty, create a map bundle.

## Try the example presets

| Download | What the front sign shows | How to use it |
| --- | --- | --- |
| <a href="/examples/destination-displays/99%20Adstow%20Bay.json" download>99 Adstow Bay.json</a> | **99** to **Adstow Bay**, with “Via Town Centre - Seafront - Harbourside” underneath. | Save it in your named preset folder. Choose **Load preset > 99 Adstow Bay**, then **Apply**. |
| <a href="/examples/destination-displays/NIS.json" download>NIS.json</a> | **000**, **Sorry**, and **NOT IN SERVICE** on a static front page. | Save it alongside the 99 preset. Choose **Load preset > NIS**, then **Apply**. |
| <a href="/examples/destination-displays/maps/Bowdenham%20V5/display-presets.json" download>Bowdenham V5 display-presets.json</a> | **402** to **Wotton High Road**, via Apsley Bus Station and St Kathryns Hospital. | Keep the filename `display-presets.json`. On Bowdenham V5, the bundle matches timetable trip `402 AS-WHR`. |

All three examples include separate front, side, rear and rear-number designs. They reference installed display fonts. For the original lettering, check the font names in the JSON against your OMSI 2 `Fonts` folder.

For a personal Windows install, paste `%AppData%\neoOMSI\storage\destination-displays` into File Explorer. Arrange the files like this:

```text
destination-displays/
  99 Adstow Bay.json
  NIS.json
  maps/
    Bowdenham V5/
      display-presets.json
```

To test the map example, start the matching 402 duty in a compatible bus with **Auto-load custom display presets** on and switch on the electrics. If you already have a Bowdenham bundle, back it up before trying the example. To distribute the bundle with the map, place it beside Bowdenham V5's `global.cfg`.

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
