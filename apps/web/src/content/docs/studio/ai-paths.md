---
title: "AI paths and traffic rules"
description: "Draw vehicle, pedestrian and rail paths. Set speed, access and traffic density."
---

For a quick look, choose **Tools → AI paths · Show**. Use **AI paths · Hide** to clear the coloured lines. To edit paths, choose **AI paths** on the top bar, then **Vehicles**, **Pedestrians** or **Rail**. **Modern** shows arrows and endpoint diamonds. **OMSI 2** uses the installed helper textures where available. The ordinary viewport has a separate **AI path helpers** setting.

## Inspect an existing lane

Click a lane in **Inspect**. Use the lane list for overlapping paths. You can inspect a newly drawn or pasted road immediately. Blank fields mean the lane has no explicit override. Check upstream signs separately.

| Setting | Effect |
| --- | --- |
| Speed | Local speed limit in km/h |
| Priority | Lower (64), Default or Higher (192) |
| Indicator | Use the path default, switch signalling off or choose left or right |
| Buses & cabs / Trucks | Allow the indicated vehicle types |
| No cars | Exclude ordinary cars. Taxis can still enter with an access allowance |
| No overtaking | Prohibit passing on this lane |
| Reverse capable | Allow a scheduled bus to back out of a drive-in bay |
| Traffic by group | Override density for a group from `unsched_vehgroups.txt` |

To make a bus lane, check **Buses & cabs** and **No cars**, then check truck access. Timetabled buses are handled separately. Vehicle restrictions may have no effect on footpaths.

Density presets are None (0), Extreme low (0.001), Very low (0.1), Low (0.5), Normal (1) and High (3). **Default** clears the override. Use **Other rules** for a native keyword, value and group.

## Set an indicator

Choose **AI paths → Vehicles → Inspect**, click the lane and find **Indicator** in **Path Rules**. Use **Left** for a left turn and **Right** for a right turn as seen by the driver, including on UK maps. On a new path the setting covers every segment in the drawing.

**Default** uses the underlying junction indicator where available and allows Studio to infer turns. **None** explicitly turns off the lane indicator. **Save all** stores the override on that placement as a `neo_blinker` rule. Compatible neoOMSI builds use the override for signalling. It leaves the turn geometry and give-way rules alone. To set a native junction indicator instead, use **Junction Editor → Paths → Geometry → Indicator**.

## Mark a bay for reversing

Choose **AI paths → Vehicles → Inspect**. Select the lane leading into the bay, tick **Reverse capable** and choose **Save all**. If paths overlap, use the lane list to check the selected path number. Untick the box to clear the marker.

The marker saves a `neo_reverse_capable` rule on that placement. Ordinary traffic still follows the lane forwards. A scheduled bus also needs a route out of the bay.

1. Draw the marked lane from the bay entrance towards the stop. Leave room behind the bus. Use a single lane for the section it will reverse along.
2. Start the next forward lane at the entrance, within 1.5 m of the marked lane’s start and more than 2 m from its far end. Its initial heading must be within 60° of the bay lane’s starting heading. Leave this exit unmarked.
3. In the [route editor](../routes/), calculate the leg from the bay stop to the next call. Check that it follows the marked lane back to the entrance before taking the forward exit. Recalculate existing links if necessary.
4. [Test the trip in a compatible neoOMSI build](../settings/#test-the-current-map-in-neoomsi). The scheduled bus serves the last call on the lane and waits for its doors to close before backing up. Check clearance behind it, particularly where pedestrians cross.

If the bus keeps driving forwards, check that the trip calls at the bay and the next path starts at the bay entrance. Ticking the box alone leaves existing trip paths unchanged.

## Draw by hand

1. Choose **Draw**, width and travel direction. With snapping on, click an endpoint diamond. A green centre confirms the snap. A position-only warning means the headings conflict. Adjust **Snap radius** if you keep picking the next lane.
2. Click to add waypoints. **Click height** raises free points above the clicked surface. In **Auto**, enable **Automatic AI pathing** to smooth successive bends or clear it to fit one section at a time.
3. For a manual turn, choose **Left** or **Right** and set the radius or angle in drawing order. A free arc needs a radius at least half the span. With two fixed headings, use a radius or Auto. Check grade and minimum radius.
4. Drag a ring to reshape the line. **Esc** removes a point. **Enter** finishes this path in memory so you can start another. Reopen a draft in **Finished · Unsaved → Edit**. **Back to map** keeps your work.

## Follow a spline or fill a gap

- **Spline** follows curvature and grade. Choose **Single** or **Opposing pair**, lane spacing and driving side. Positive offset moves both lanes right in the spline's forward direction. Automatic pathing follows up to 128 connected sections, or 64 per side for a pair. It stops at ambiguous links, gaps or unloaded tiles.
- **Suggest connection** searches up to 35 m ahead of one open end.
- **Auto junction** proposes turns for the active path type. Set a radius and click the junction centre. Toggle orange proposals by source and destination IDs. Check legal turns, obstructions and [signal assignments](../traffic-lights/) yourself.

Rail uses type 2 paths. Inspect width, direction, third-rail voltage and irregularities where available. A drawn route still needs physical track, signalling and scheduled services.

## Save or delete a path

**Save all** creates invisible splines with profiles under `Splines\neoSTUDIO`. Include the referenced files with your map. Multi-tile saves require tile version 11 or later. Saved standalone paths move independently of their source roads.

Use **Inspect → Delete path** for a standalone segment. Studio removes its rules and releases linked ends on save. For a lane built into a road, [edit the selected spline section](../roads/#change-the-lanes-on-one-section). For junction paths, use [Junction editor](../traffic-lights/). Check timetable and Chrono references before removing a path.
