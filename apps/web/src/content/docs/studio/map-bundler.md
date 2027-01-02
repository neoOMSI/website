---
title: "Map bundler"
description: "Create and verify a ZIP of a map or expansion, review dependencies and check which files may replace existing content."
---

Open the map you want to share and choose **Map → Map bundler…**. The bundler creates a ZIP archive. It includes pending edits in a private copy and leaves your working map and **Save all** queue intact.

## Choose what to distribute

| Package type | When to choose it |
| --- | --- |
| **Map only** | Players already have the required assets. Files outside the map folder are excluded, even scenery and splines created specifically for this map. |
| **Complete package** | You want to include selected scenery, splines, textures or other resources alongside the map. Check the preselected map assets. Select any additional packs or buses you have permission to distribute. |
| **Expansion pack** | Players have an earlier release. Use **Choose base map…** to select a separate copy of that release beside your edited map in the same `maps` folder. Studio offers additions and changes and lists removals for manual review. |

For an expansion, start with the edited map open. If you edited **Town test** and selected **Town** as the base, the patch targets `maps/Town`. Check the exact base version before sharing. Extracting a ZIP does not remove obsolete files.

Enter **Author** and **Version**. Use the optional **Description** to explain requirements or identify the base release. Choose **Scan dependencies**. Allow disk space for the snapshot, the ZIP and a temporary extraction.

## Review files and requirements

1. Select a category to see its folders. Open a folder to choose individual files or search by filename. **Select all** and **None** affect the entire category, including files outside the filter.
2. For **Map only** and **Complete package**, keep `global.cfg` and all the available tiles it lists selected. If the source already lacks a tile, the scan reports it as missing. Check those warnings before sharing. Check the folder counts for your own [traced assets](../spline-creator/) and imported scenery. For a complete package, review shared textures, tickets and money, road traffic, rail, buses, passengers and drivers too.
3. Choose **Review package**. Check missing files, scan warnings, potential replacements, external requirements, omitted files and ZIP contents. Review script-selected assets separately. The scan can miss references built at runtime.
4. Use **Back** to change the selection. For a pack you cannot redistribute, leave its files out and tell players where to get it. Confirm **I have permission to redistribute every selected file** only after checking those permissions.

## Verify the ZIP

Choose **Create and verify ZIP…** and give the archive a new filename outside the installation. Studio extracts the archive into an empty temporary folder and checks the files against the source. It also reads the map configuration when included.

Read `INSTALL.txt` and `neoSTUDIO-manifest.json` in the finished ZIP. The manifest contains the complete lists, including entries beyond the review screen. Test the package on a separate installation or copy with the listed requirements. For an expansion, use a clean copy of the required base. Back up affected folders and check each replacement before extracting. Open the map, try an [entry point](../maps-tiles/#add-or-rename-a-bus-entry-point) and run a [test service](../service-simulation/).
