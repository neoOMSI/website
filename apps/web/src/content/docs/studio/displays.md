---
title: "Custom displays"
description: "Preview bus panels and export or import destination presets."
---

Open **Services → Custom displays**. Start from the map timetable or use **HOF editor…** to prepare a [depot](../hof/). Studio reads pending trips and the active [Chrono date](../chrono/). On maps such as Bowdenham V4, choose the date before opening the designer because the base timetable can be empty. You can work without a previous catalogue.

## Choose what triggers a sign

- **Sync timetable** adds trips from the timetable, including pending routes. Each preset matches the original trip name. Check both directions.
- **Sync HOF** adds destination codes, with a separate rule per line when the HOF lists several lines for a destination. A destination without a line uses its code alone. Use these rules for destination selection outside a scheduled trip.

Both sync actions keep existing designs in the editor. To refresh one HOF design after editing the destination strings, open the trip in **HOF editor → Routes & IBIS** and choose **Preview on bus…**. This refreshes the first page and leaves later pages in place.

To reuse a design from the map, select a trip or destination code, match **Preset compatibility** to the original and choose **Load map pages**. This copies the front display text and timings from the pending or saved catalogue. Shared fonts, alignment and scrolling remain as set in the editor. **Undo page** brings back the pages you had before loading.

## Prepare a destination

1. Search for a trip, number, destination or supporting text. Use **Clear all**, search for a line, then choose **Include results**. **Exclude** removes the current matches from the selection. Use **Included only** to check the gold dots before applying. A catalogue can contain up to 512 routes.
2. Check **Route no.** and **Destination**. For line 402 with the destination “402 Wotton High Road”, Studio starts with “Wotton High Road” to avoid showing 402 twice. You can edit either field.
3. Choose **Basic** for a number and destination. **Advanced** adds a supporting line suggested from up to three intermediate stops. Edit it to match the actual service.
4. Use **+ Page** to copy a page and change the message. For example, show the destination for eight seconds and a via point for four. Each trip supports 16 pages with durations of 1–120 seconds.
5. Move pages with **Earlier** and **Later**. **Copy page** and **Paste as new** also work between trips. Use **Undo page** or **Redo page** to step through recent page edits.

## Preview on a bus

Open **Choose bus…** and select an installed `.bus` file. Use **Next system** and **Next panel** if available. Check the caption for the panel and native pixel dimensions.

Choose the route number side, then set destination, number and supporting fonts or leave them on **Auto**. Try **Static**, **Scroll** or **Scroll & reset** for long messages. Scrolling speed is in pixels per second. Align **Text** and **Via** independently. These style choices apply across the catalogue.

Click a page to start playback there. **Pause** holds the current frame. Check front and side panels. The preview uses neoOMSI's panel renderer before glass, lighting and 3D material effects. Flipdot text stays still.

## Choose which buses can use the file

| Preset compatibility | Scope |
| --- | --- |
| All compatible displays | Default for any compatible panel |
| This display system | Only the selected system across buses |
| This bus folder | Only vehicles in the selected folder |
| This bus folder and display system | Both conditions must match |

Check the target beside the selector. Choosing a preview bus alone leaves the default scope broad. Compatibility applies to the entire export. The game's own automatic preset preference stays unchanged.

## Export and install

Studio exports front display pages. neoOMSI adapts them to the other panels. If you have custom side or rear pages, use **Copy map catalogue** to back them up first. Applying a matching preset replaces the entire design, including those pages.

**Apply to map** queues the included designs for `display-presets.json`. It replaces designs that match the same trip or HOF binding and compatibility scope, and keeps unrelated rules. To change one route, use **Clear all** and include only that route before applying. Click **Save all** to install the changes.

**Export presets** writes a separate version 1 JSON catalogue immediately. Choose a new filename to keep the existing file. **Import catalogue** queues a complete replacement of the map catalogue for **Save all**. Use this when you want to replace every rule.

**Copy map catalogue** and **Copy profile catalogue** appear when the corresponding files exist. They copy the original contents. Standard OMSI 2 ignores these presets.
