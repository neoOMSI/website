---
title: "Smart traffic lights"
description: "Build a junction, link signal heads to lanes and edit phases."
---

Start with one approach and follow it through the junction. A **path** tells a vehicle where to drive. A **channel** tells it when to go. A **head** is the physical light that drivers see. The path and the head must use the same channel for the driver to see the correct signal.

For example, two lights on opposite sides of a stop line can both show **0 Main**. A separate right-turn arrow could show **1 Right**. The pole holding a light does not determine which traffic it controls.

## Open or create a junction

Open **Map → Junction editor…**. Select a crossing in the viewport or the left list. You can also select a crossing in the ordinary map view and choose **Edit junction paths…**.

- **New** creates an unsignalled four-way path layout. Click the ground between open road ends. Set the radius to reach the lane ends and choose **Auto-detect road paths** before editing the starter paths. Check the suggested turns. Use **Ctrl + Z** to restore the starter layout and try another radius. If there are no suitable open ends, the original layout stays in place.
- **From .sco…** places an installed crossing with inline paths. Use this for an existing road mesh. **New** supplies paths only. Toggle **Junction helpers** to locate editor-only markers.
- Click a coloured path or its numbered row. Edit the local start, heading, radius, length, slope, width, type, direction and indicator under **Geometry**. To add a turn, select the entry path, enter the outgoing path number under **Fit turn to exit** and choose **Fit turn**. It keeps both original paths.

For a controlled junction, choose **Smart traffic lights…** in the editor. You can switch back with **Edit junction paths…** without saving. **Map → Smart traffic lights…** lists loaded signal controllers. Selecting a linked head also opens its controller from the inspector.

Load the junction and its signal objects together. Switch on [Top down](../controls/#work-from-above) and follow the arrows from the incoming road. Right-drag to pan across the junction while keeping the camera straight down.

If a junction has no linked heads, tick **Include inactive** in **Smart traffic lights** to find it.

## Draw or connect paths

Select a junction in **Map → Junction editor** and use the **Paths** section on the right.

- **Draw path** uses the same waypoint controls as **AI paths**. Choose Vehicles, Pedestrians or Rail. Click to start, then click along the route. With snapping on, start near an incoming arrow end and finish near an outgoing start. You can also draw on open ground. Drag a white ring to reshape the path. Use **Auto** for a smooth bend or set a left or right turn by radius or angle.
- **Enter** finishes the drawing and selects its sections together. During drawing, **Esc** or **Delete** removes the last point. **Save all** writes the junction to disk.
- **Connect paths** fills a gap between two existing paths on this junction. Click a white diamond at one end of the gap, then a green diamond at the other end. Grey ends have an incompatible type or direction. Click the orange diamond to pick again. **Esc** leaves connection mode.
- For example, to turn right from a westbound path onto a northbound path, choose the west end of the first path and the south end of the second. **Fit turn** makes the same connection by path number, from the incoming end to the outgoing start. Both original paths stay in place.

## Drag and rotate junction paths

In **Map → Junction editor**, select a junction and open its paths. Click the coloured line in the viewport or choose its number in the path list. Zoom in where several turns overlap.

1. Choose **Move** (**M**) and drag the gizmo arrows or planes. The blue arrow changes height. You can also drag a section along the ground. Its ends move together. Studio reshapes the connected sections, keeping their far ends in place.
2. To move several sections as a unit, hold **Ctrl** and click each additional section. Release Ctrl and drag one of the highlighted lines. Ctrl+click toggles a section and **Single** returns to the active section.
3. Choose **Rotate** (**R**) and drag the blue ring to change heading around the centre of the selected endpoints.
4. Choose **Ends** to move just the end nearest your initial click. This is useful when the stop line is right but the exit is slightly out.
5. Press **Delete** to remove the selected path sections. Use **Single** first to remove only the active section. Keep at least one path in the junction. Studio protects junctions with indexed block paths from path removal.

Studio matches endpoints within 12 cm on paths of the same type inside this junction. It may split a connecting curve into two arcs. The new sections inherit the original signal assignment. Neighbouring road splines stay where they were. If a turn cannot fit, try a smaller drag. **Ctrl+Z** undoes a drag in one step.

## Repair short gaps and overlaps

Load both sides of the join. In **Map → Junction editor**, select the junction and choose **Check joins**. Studio lists compatible gaps and overlaps above 20 cm and up to 1.5 m. Orange shows the original path and green shows the proposed change. Check the distance, route references and lane rules.

Choose **Snap** for one repair. For several, select **+** beside each proposal or choose **Select safe**. Review any **!** individually. **Apply selected** stages the compatible repairs together. Use **Undo** once to reverse the batch. Run **Check joins** again if you changed a path after the preview.

## Check the result

Choose **Map → Validate junctions & lanes**. Studio checks the loaded tiles. Click a finding to move the camera to the affected placement. The selected warning explains what Studio found, shows the measurements and suggests what to check. For example, a signal that runs for 58.5 seconds in a 60-second cycle is 1.5 seconds short. Studio leaves the lanes unchanged.

| Finding | What to check |
| --- | --- |
| Signal cycle length | In **Smart traffic lights → Signals**, compare the channel’s total phase time with **Cycle (s)**. A short sequence holds the last phase. A long one restarts before all phases finish. |
| Missing signal | The lane refers to a channel that no longer exists. Select the lane in **Paths** and check **Controlled by**. Choose the intended channel or **No signal** for an uncontrolled lane. |
| Crossing on green | Two paths cross at a similar height and can show green together. Check their channels and compare the green intervals on the timeline. Use **Test AI traffic** to watch both turns. |
| Invalid width or coordinates | Check the path position. For a road lane inside a junction, give it a positive width in metres under **Geometry**. For a spline, check the path in its profile. |
| Rail path with a width of 0 m | The path may mark the centre of the track. If trains follow the rails correctly, leave it as it is. |
| Possible gap or open end | Check the next tile is loaded and the road should continue. Compare both ends, including their heights. Use [Connect paths](#draw-or-connect-paths) for a missing link inside one junction. |
| Sharp join or conflicting directions | Follow the arrows through the join. Align the ends for a smooth turn and check that traffic can leave one path and enter the next. |
| Duplicate lane or overlapping starts | Compare both paths, their directions and their signal assignments before removing any section. Two turns can share a starting point. |

After editing, choose **Check again**. Test the junction in [simulation](../simulation/) to check clearance and detector behaviour.

## Pick the lane at the stop line

1. Click a path in the viewport. Studio opens **Paths** on the right and scrolls to its row. Check its number, direction and **Controlled by** selection.
2. Follow the arrows through the junction. A movement can span several paths. Assign the channel to the segment where traffic should wait. An exit that never needs to stop can stay on **No signal**.
3. Repeat for each turn from that approach. Give a protected turn its own channel if it needs different timing. Two lanes that always stop and go together can share one.

## Decide whether to rebuild

**Generate signal timings** follows incoming lanes and groups approaches on an unassigned layout. For a configured crossing it preserves existing channel numbers and stop lines, including those partway along a chain. Existing incorrect assignments still need manual correction.

**Rebuild signal timings** replaces phase timings and clears detector events. To fix just one lamp, go directly to **Heads**. Undo a rebuild with **Ctrl + Z**.

## Programme two approaches

In **Signals**, add or select a channel and give it a meaningful name. **Cycle** is the length of one full repeat for the junction. Each channel has its own ordered list of phases within that same cycle. Use **+ Phase**, choose a state and enter seconds.

For a test crossing with two conflicting approaches, try a **36 second** cycle. Enter the phases in each row from left to right.

| Channel | First | Second | Third | Fourth |
| --- | --- | --- | --- | --- |
| 0 Main | 6 Green, 12 s | 9 Amber, 3 s | 0 Red, 21 s | — |
| 1 Side | 0 Red, 18 s | 6 Green, 12 s | 9 Amber, 3 s | 0 Red, 3 s |

Both roads have red from 15 to 18 seconds and again from 33 to 36 seconds. Check every turn and pedestrian crossing before adapting these example timings to a real map.

### Remove a phase or channel

Choose **Delete** beside a phase duration to remove that phase. Each channel needs at least one phase.

To remove a channel, select it in **Signals**, choose **Delete channel** and check its name before confirming. Its paths become unsignalled, its heads switch off and its detector events are removed. Studio renumbers later channels and keeps their assignments. **Undo** restores the whole change.

## Assign the physical lights

1. Open **Heads** and select **0 Main**. Highlighted rows are heads already assigned to that channel.
2. Click each head facing the main approach. Use its object ID to distinguish identical models. Select **1 Side** and repeat for the side road.
3. Click a highlighted row again to clear the assignment. The head reads **Off** and stays linked to the junction for later use. To move a head directly, select the destination channel and click the head once.

To add lights, choose a signal head and optional post in **Smart placement**. Review the approach directions and exit counts. Enable the approaches you want, set the side, offset, height and rotation, then choose **Place enabled signals**. Check which way each head faces.

Studio stores the controller link in `[varparent]` and the channel number in the head's first label. The head and post are separate placements. To change the controller for a head on another tile, select the junction and [open Linked tiles…](../attachments/#manage-links-from-other-tiles). Use the **Controller** row to keep the head on its post.

### Control a filter arrow separately

On a compatible Road-hog123 head, select **Main 1** and click **Straight**, then select **Main 1 Right** and click **Right arrow**. Each arrow follows its own channel’s green interval. Assign the vehicle lanes separately in **Paths**. Studio combines the two timings into a lamp-only channel when saving and restores the separate controls when you reopen the map.

Choose **Use phases** to run both lamps from one channel. State **6** lights the main green, **7** lights both greens, **1** lights the filter with red and **4** lights it with red and amber. The lower strip shows the filter. If **Heads** reports a conflict, check whether the filter overlaps amber alone, flashing amber or an off phase. The head cannot show those combinations.

## Test and save

[Run the junction simulation](../simulation/) before saving. Check both the visible lamps and the vehicles waiting at each line.

**Done** leaves your edits pending. **Save all** writes a separate `neoJunction_*.sco` beside the template or under `Sceneryobjects\neoSTUDIO` for new layouts. Other placements keep their original asset. Include the generated file and its dependencies with the map.
