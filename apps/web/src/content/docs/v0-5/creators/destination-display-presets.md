---
title: Distribute destination display presets
description: Package route-specific signs for a map, choose matching rules for different bus displays, and ship the artwork and fonts they need.
---

For a livery pack or a design that drivers choose themselves, share a named preset. For a map that should show the right sign when a driver starts a duty, export a map bundle. Both use JSON, but the game loads them from different places. For the editor controls, see [Custom destination displays](/docs/v0-5/player/custom-destination-displays/).

## Share one named design

1. Create the sign on a supported bus. For example, set the route number to `99` and the destination lettering to `Adstow Bay`. Under **Single presets > Export single preset**, enter `99 Adstow Bay` and confirm. The filename is `99 Adstow Bay.json`.
2. Open the named preset folder below and copy **that JSON file** into your download or add-on ZIP. Check [which fonts to supply](#artwork-and-fonts) before publishing.
3. Tell the recipient to extract `99 Adstow Bay.json` **directly into their own named preset folder**. They can create the folder if needed. The picker also finds older named presets in the parent folder.
4. Open **Alt > Custom destination display > Single presets > Load single preset**, choose **99 Adstow Bay**, then **Apply to bus**. Switch on the bus electrics to see the sign.

| Platform | Named preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays\single` into File Explorer. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays/single`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays/single`, or `$XDG_DATA_HOME/neoOMSI/storage/destination-displays/single` if configured. |

The filename is the name shown in the picker. Naming a design after a route does not assign it to that service. To have the game select a design automatically when a driver starts a duty, create a map bundle.

## Artwork and fonts

Single presets and map bundles store a copy of each imported image in the JSON. The `artwork` field holds the original file as a list of bytes. neoOMSI reads those bytes to reconstruct the image, including transparency and GIF animation. You can leave the source images out of the download. To reduce the size of a bundle, resize large images before importing them. Scaling a logo down in the editor only changes how large it appears on the sign.

For the destination, supporting text and route number, the JSON stores font names. Check all three when preparing a download.

- **Fonts supplied with the bus.** List the bus or add-on that provides them. Drivers who installed its fonts already have what they need.
- **Extra fonts.** If you can redistribute them, include the `.ttf` file or the OMSI `.oft` file and its companion bitmaps in your package under `OMSI 2/Fonts`. Otherwise, tell drivers where to get them. After installation, drivers can choose **Images & fonts > Rescan installed fonts** and reload the preset.
- **Designs for several buses.** For a missing Hanover font, neoOMSI first looks for another font with the same code after `_HAN_` in its name. If it finds no match, it tries to fit the text using an available display font. Check the preview on each target bus, especially two-line signs and small route numbers.

## Try the example presets

| Download | What the front sign shows | How to use it |
| --- | --- | --- |
| <a href="/examples/destination-displays/99%20Adstow%20Bay.json" download>99 Adstow Bay.json</a> | **99** to **Adstow Bay**, with “Via Town Centre - Seafront - Harbourside” underneath. | Save it in your named preset folder. Choose **Load single preset > 99 Adstow Bay**, then **Apply to bus**. |
| <a href="/examples/destination-displays/NIS.json" download>NIS.json</a> | **000**, **Sorry**, and **NOT IN SERVICE** on a static front page. | Save it alongside the 99 preset. Choose **Load single preset > NIS**, then **Apply to bus**. |
| <a href="/examples/destination-displays/maps/Bowdenham%20V5/display-presets.json" download>Bowdenham V5 display-presets.json</a> | **402** to **Wotton High Road**, via Apsley Bus Station and St Kathryns Hospital. | Keep the filename `display-presets.json`. On Bowdenham V5, the bundle matches timetable trip `402 AS-WHR`. |

All three examples include separate front, side, rear and rear-number designs. They reference installed display fonts. For the original lettering, check the font names in the JSON against your OMSI 2 `Fonts` folder.

For a personal Windows install, paste `%AppData%\neoOMSI\storage\destination-displays` into File Explorer. Arrange the files like this:

```text
destination-displays/
  single/
    99 Adstow Bay.json
    NIS.json
  maps/
    Bowdenham V5/
      display-presets.json
```

To test the map example, start the matching 402 duty in a compatible bus with **Auto-load custom display presets** on and switch on the electrics. If you already have a Bowdenham bundle, back it up before trying the example. To distribute the bundle with the map, place it beside Bowdenham V5's `global.cfg`.

## Build a map bundle

1. Load the map and open the custom display editor on a representative bus. Under **Route presets > Choose route or draft**, pick the timetable trip for the first direction. Timetable entries show the line, terminus and trip name. HOF destinations appear in the same picker with their numeric codes.
2. Design the sign, then set **Preset compatibility**. Start with **All compatible displays** for the common design. Add a narrower rule if a particular bus folder, display system, or combination of both needs a different layout.
3. Choose **Export as route preset**. This updates the matching entry in your local map bundle. Export the return direction and each short working separately. To give a particular fitted sign its own version of the same trip, choose **Copy route draft**, change the compatibility and export the copy.
4. Wait for the export notification, then find `display-presets.json` at the path it shows. Copy the file beside the map's `global.cfg` and ship it with the map.

Each export combines the map's existing presets with your saved edits. For example, if you change only the 402, the exported file can still include the map's 421. In your own game, the 421 continues to follow updates from the map author. Export again after a map update to include those changes in the file you distribute.

For example, a package with its own TrueType font could contain:

```text
OMSI 2/
  maps/Example Map/global.cfg
  maps/Example Map/display-presets.json
  Fonts/ExampleMatrix.ttf
```

Open the folder for your platform, then open your map's folder to find `display-presets.json`.

| Platform | Local route preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays\maps` into the File Explorer address bar. `%AppData%` normally opens `C:\Users\<username>\AppData\Roaming`. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays/maps`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays/maps`. If you set `XDG_DATA_HOME`, use `$XDG_DATA_HOME/neoOMSI/storage/destination-displays/maps`. |

**Load route preset** brings the best match for the selected route back into the editor. **Discard draft** removes its working copy and keeps previously exported rules.

You can also give the exported `display-presets.json` to a multiplayer host. Drivers choose **Load MP preset** to preview the server's design for their selected route. For the filename and location to use, see [Dedicated server setup](/docs/v0-5/server/#share-route-display-presets) or [Hosting from the game](/docs/v0-5/player/multiplayer/#hosting-from-the-game).

## How rules match

A **timetable route** rule matches the trip name on the current map. Two buses can use different HOF files, or one can run without a HOF, and both can use this rule. Export a rule for each direction or variant you want to cover, including Sunday trips that share the weekday line and destination. With a HOF loaded, the cab controller determines boarding. Without a HOF, the selected trip supplies the boarding service. In either case the design can use abbreviated lettering or artwork alone. The operational-number field is disabled for a timetable rule.

Scheduled traffic can use these rules from a map bundle or a driver's local route presets when **Auto-load custom display presets** is on. To supply signs for traffic with a map, ship `display-presets.json` beside `global.cfg`. A multiplayer server's optional preset bundle is a separate download for drivers to preview and apply.

A **HOF destination** rule matches the destination code. Set **Match HOF route number** to restrict it to a line as well. A blank number matches any line serving that code. This number is a matching condition. Changing the number drawn on a page changes the artwork.

Auto-load, **Load route preset** and the pause menu's **Load map custom display preset** check the local and map files for the most specific match. A timetable trip takes priority over a HOF destination. Within either type, the order is bus folder and display system together, folder alone, system alone, then all compatible displays. A bus folder covers the variants inside it. Auto-load and the route editor prefer the local file on a tie. The pause menu's **Load map custom display preset** prefers the map file on a tie. **Load MP preset** checks only the server bundle for the selected trip or HOF destination and uses the same bus compatibility order.

The version 1 bundle contains a `rules` array. Each rule pairs a portable `design` with a timetable `map_route` or HOF `display_code`, plus optional `route_number`, `system` and `vehicle_folder` restrictions. Outputs are stored by role, such as `front`, `side`, `rear` and `rear_number`. A missing output design can fall back to the front design when adapting to another bus. Export through the editor to preserve embedded media and matching fields. A bundle can hold up to 512 rules and 32 MiB of JSON.

## Check the package as a recipient

Use a clean user profile or ask a second tester to install the package so personal map rules and fonts cannot mask a missing file. Start a fresh drive and check the following.

- **Route selection.** Pick the duty, power the bus and check that the outward and return signs load automatically. Try **Load map custom display preset** too.
- **Small signs.** Check the smallest side and rear outputs on each bus. For a [two-line rear sign](/docs/v0-5/player/custom-destination-displays/#add-a-line-below-the-rear-number), try the widest route number with the supporting line visible.
- **Moving artwork.** Watch a [scrolling icon](/docs/v0-5/player/custom-destination-displays/#scroll-a-rail-icon-with-the-text) through a full repeat. Check that it stays with the right line and that the message still makes sense on a stationary flipdot sign.
- **Passenger boarding.** Test a timetable preset on its assigned trip with **No HOF** selected. For a named preset, check [who boards](/docs/v0-5/player/custom-destination-displays/#passenger-boarding) both on duty and in free drive.

If a specific vehicle fails discovery, collect the report from **Appearance > Discovery report** or the path in the unsupported-display message. The report identifies the loaded vehicle and fitted display. Keep it separate from the preset bundle.
