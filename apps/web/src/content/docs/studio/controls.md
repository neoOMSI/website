---
title: "Controls and copying"
description: "Fly at different speeds, lock the top-down view and move or copy objects and connected splines."
---

Hold the right mouse button over the map to leave a search field and fly. A quick right-click moves the camera to the point you clicked.

## Camera

| Action | Key |
| --- | --- |
| Look around in 3D or pan in Top down | Right drag |
| Fly forward, left, back or right | `Right mouse + W`, `A`, `S`, `D` |
| Fly faster | `Shift` (hold) |
| Fly slowly for precise alignment | `Alt` (hold) |
| Move to a spot in 3D, 1.8 m above the surface | Right-click |
| Pan | Middle drag |
| Zoom | Scroll wheel |
| Lower or raise the camera | `Q` or `E` |
| Focus the selection | `F` |
| Lock or unlock the overhead view | **Top down** |
| Centre and show the whole current tile | **Fit tile** |
| Cycle through overlapping objects | `Alt + Left-click` |

For a close adjustment, hold **Alt** and the **right mouse button**, then use **WASD** to move or drag to look around. Alt also slows panning and zooming. If you hold both Alt and Shift, Alt takes priority. [Set the three camera speeds](../settings/#set-camera-speeds) independently.

## Work from above

Choose **Top down** above the viewport to look straight down with north at the top. Right-drag to pan or hold the right mouse button and use **WASD**. A quick right-click centres the view on that spot at the same height. Click **Top down** again to restore your previous viewing angle.

**Fit tile** replaces **Frame tile**. It centres the current tile and adjusts the zoom to fit between the sidebars. You can use it in either view. If you want to see a single selected object instead, press **F**.

**Map grid** in the right panel reports tile coordinates, local east and north positions and height in metres for the camera and selection.

## Transform a group

**Ctrl + click** adds or removes objects or splines in the explorer or viewport. Select members across loaded tiles, then drag the selection to move it together. Group rotation uses the group centre. Click one item without Ctrl to work on it separately.

| Action | Key |
| --- | --- |
| Move | `M` |
| Rotate | `R` |
| Free rotation while in Rotate | `R` |
| Lock pitch, bank or heading where supported | `X`, `Y` or `Z` |
| Accept free rotation | `Enter` or left click |
| Cancel free rotation | `Esc` or right click |
| Cancel an Object line preview | `Esc` |
| Delete selection | `Delete` |

In **Move**, drag red for east, green for north or blue for height. A square moves along two axes. **Hide gizmo** still allows ground-plane dragging. **Show gizmo** restores the handles. In free rotation, move horizontally for heading or vertically for pitch. Changing the axis restarts the preview from the original pose.

## Copy a street or stop

1. Select the objects or linked sections you need. Press **Ctrl + C**. While drawing a road, this copies the whole fitted chain.
2. Point at the destination road or ground and press **Ctrl + V**. Load all destination tiles first. Studio places the group centre at the pointer and retains spacing, relative heights, orientations, labels and traffic rules.
3. Move or rotate the pasted selection. Pasted segments keep links within the group and attached scenery such as lamp rows. External ends are free for snapping. Copying a post or one of its attached parts copies the [whole assembly](../attachments/).

Copying a bus stop cube creates a separate stop. To send selected trips to the copy, use [Services → Bus stops → Replace stop…](../routes/#split-a-through-stop-by-direction). Unsaved copies work immediately.

**Ctrl + X** queues removal even if you never paste. **Pending changes → Restore** recovers a queued removal before saving. Use copy for assemblies with saved parts. Detach manually joined scenery before cutting a road. Registered entry points and objects with linked variables have additional restrictions.

## Copy between maps

Copy the selection with **Ctrl + C**, open the destination with **Change maps**, then point at the destination and press **Ctrl + V**. The clipboard survives map changes while Studio is open. Both maps need access to the referenced assets.

For a group you want to use again, select the placements, open **Map → Import & compare…**, enter a group name and choose **Save selection**. Select the group from the library on another map and press **Ctrl + V** over the destination. Save custom junctions and road definitions first. The library stores the arrangement locally and references the installed assets.

## Compare and import an area

1. Open the destination map, select the target tile and click **Fit tile**. Open **Map → Import & compare…**.
2. Select the source map. Enter the source tile coordinates. For example, use X `-2` and Y `8` for `tile_-2_8.map`. Enter a [Chrono date](../chrono/) as `YYYY-MM-DD` or leave it blank for the base map.
3. Enter the east and north coordinates of the south-west corner within that tile, then the width and height in metres. The initial rectangle covers the tile. Choose **Objects**, **Splines** or both.
4. Choose **Compare**. Orange marks differences in the source and blue marks differences on the current tile. Check the rectangle and the counts underneath. **Skip matches** avoids copying matching placements at the same coordinates.
5. Choose **Add at same tile coordinates** to keep the local positions on the destination tile, or **Copy for Ctrl + V** to place the area elsewhere. Review the pending placements before **Save all**.

The import adds scenery to the current layout. It includes whole spline sections whose origins fall inside the rectangle. Terrain, timetables, registered entry points and variable-linked signals stay behind. Check connections at the edges, any overlapping scenery and the affected service routes. For world-coordinate maps, use **Ctrl + C** and **Ctrl + V** instead.

## History

| Action | Key |
| --- | --- |
| Undo across tools | `Ctrl + Z` |
| Redo | `Ctrl + Y` |
| Save all pending changes | `Ctrl + S` |

Undo history belongs to the open map. [Learn how to restore saved changes](../first-map/).

## Overlapping objects and placement

- **Alt + left-click** cycles through overlapping objects at the pointer. Check the ID in the inspector before changing anything.
- Set **Settings → Editor → Placement grid** to snap free object and road clicks to a spacing from 5 cm to 5 m. Road joins take priority. Choose **Off** for free placement.
- Select the star beside a command in **Map**, **Services** or **Tools** to keep it at the top of that menu. Select the star again to unpin it.

## Map utilities

- **Ctrl + D** duplicates the selected object, group or spline near the original. The previous clipboard stays available. The duplicate can be moved immediately.
- **Tools → Keyboard shortcuts** reassigns Move, Rotate, the three rotation axes and Focus. Select **Apply keys**. Q and E remain camera controls.
- **Tools → Bookmarks** stores a named view for this map. Click the name to return to it. **Find by ID** searches placement IDs, asset names, labels and tile filenames.
- **Tools → Measure** uses two clicks to show straight-line distance, horizontal distance, rise and grade. The next click starts a new measurement.
- **Tools → Route icons & directions · Hide** clears floating arrows, route text and stop icons. Use **Show** in the same menu to bring them back. [AI paths](../ai-paths/) have a separate toggle.
- **Tools → Visibility & locks** hides layers or keeps them visible while preventing viewport selection. Lock **Route icons & directions** to select scenery behind the guides. Choose **Show and unlock all** to restore the view.
- **Tools → Replace matching objects** takes the selected object or an asset file as the source. Choose the replacement and check the count for **Selection**, **Tile** or **Map**. **Stage replacement** leaves the change in memory. Check labels and attachments before **Save all**.
