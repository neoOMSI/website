---
title: "Roads and splines"
description: "Draw roads, follow kerbs with double yellows, add centre lines and place streetlights."
---

Open **Asset library → Splines**, choose a profile and click the map twice. The first click sets the start and the second gives you a surface. Keep clicking to add waypoints. Drag white-ringed handles to adjust the road before saving.

For a custom profile, [trace a road in Spline creator](../spline-creator/). To follow an existing street network, [import OpenStreetMap roads](../real-world/) and assign installed profiles.

## Draw a bend, straight and bend

1. Choose **Auto / bend** with radius **0**. **Flowing** uses the full chain to ease turns. **Standard** fits each corner locally. For a specific radius use positive metres to turn right or negative to turn left.
2. Press **Enter** to lock the bend. Click anywhere to set a straight section at that heading. Add more straights or press **Enter** again to return to bends.
3. Choose **Done**. Click a section to open **Spline** and choose **Edit spline & textures** for length, radius and gradients. A manual edit cannot move a linked end. Returning to **Edit waypoints** refits the geometry and can replace manual adjustments.

Moving a single segment leaves neighbouring roads and separate AI paths in place. Check both joins after a move.

## Connect two roads

Enable **Snap to ends** and aim at a free end. You can connect to newly drawn or pasted splines and ends released by a pending deletion. Junctions with `[splinehelper]` connectors also accept snaps. Converted profiles with the same kerbs and lane centres can snap even when filenames differ. **Find in Splines** looks up the suggested profile. For a different width, enable **Allow mismatched profiles** and click the connector again. Check the kerbs and lane alignment. The tool keeps your chosen width. Double yellow lines seek other double yellows.

Match profiles and join an end to a start. **Reverse road** changes the drawing's direction. If you join two starts or two ends, one connection can be **aligned only**. Reversing swaps which end has a native link. Check the lane arrows there. Keep the connected tiles loaded. Native linked saves require tile version 11 or newer.

If **Pending changes** reports that a road end is already in use, compare the named drawing and spline ID. For a conflicting snap to a loaded map spline, choose **Release snap** to unlink just that end. Both roads stay in place. Check for overlap and reconnect to a free end if needed. **Ctrl + Z** undoes the release.

**Show AI paths** displays lanes. **Automatic AI pathing** can supply opposing lanes for profiles with no paths, or a shared lane below 5 m width. Check the driving side and pavement clearance. Existing profile lanes remain in place. Use [AI paths](../ai-paths/) for manual adjustments.

## Draw double yellow lines on both sides

1. In **Splines**, choose a double yellow marking such as `DoubleYellow_100.sli`. Tick **Follow road** and choose **Both sides** under **Marking position**.
2. Set **Kerb offset (m)**. The default **0.25 m** puts the centre of each pair of stripes 25 cm in from its kerb. Increase the value to move both pairs towards the middle of the road.
3. Click the road where the lines should start, then click further along it. Both sides follow the bends and gradients between those points. You can use a freshly drawn or pasted road before saving.
4. Add waypoints or drag the white rings to adjust the run. Choose **Done** to work on either side independently. Both sides stay pending until **Save all**.

For one side, choose **Left kerb** or **Right kerb** relative to the direction you draw. For a line at a different distance, choose **Picked** and click where you want the marking. Drag the first waypoint sideways to change its offset.

Studio looks for the kerbs in the road profile. If it cannot find them, it uses the edges of the vehicle lanes, then the outer edges of the profile. Check the preview on roads with wide pavements.

## Draw a dashed centre line

Choose a dashed white spline such as `CentreLine_Norm_100.sli`, tick **Follow road** and choose **Centre**. Click the start and end on the carriageway. Studio places the line halfway between the two road edges. The selected spline supplies the dash pattern.

## Troubleshoot road markings

- **A nearby line stays separate.** With **Snap to ends** enabled, Studio checks each side independently. If an existing end has a different offset or heading, Studio leaves the new end free so you can keep drawing. To connect it, match the kerb offset or use **Picked** to start on the existing end.
- **The line stops at a junction.** Keep the connecting road sections loaded. Start a new run beyond a gap, crossing or fork where the road has more than one continuation.
- **The marking disappears into the road.** Check the profile and adjust **Height offset (m)** in small steps. If you reshape the road after finishing the markings, check their alignment again. Finished markings are separate splines.

## Name a street

Click a road section and find **Street name** in the **Spline** panel. Type at least three letters, then choose **Add sign left** or **Add sign right**. The side follows the direction of the spline. You can do this on pasted and newly drawn sections before saving.

Studio places a stock street sign near the midpoint and selects it. Adjust its position and height. Use **Save all** when ready.

Studio suggests a street name from nearby signs that face the selected section. Check the sign and its distance. Type the new name and click **Rename sign** beside the one you want to change. **Select sign** takes you to it. Each sign has its own label, so check the other end of the street too.

Use **Map → Go to…** to search street signs across the map, including pending edits. Selecting a result focuses that sign. Studio can find a sign even when Navigator has no matching road label. Navigator looks for a nearby vehicle lane at least 12 m long with less than 30° of bend. Search in Navigator also needs a named lane longer than 30 m for the map label.

## Fit the ground and change materials

Choose **Follow terrain** to lift the road over high ground. **Terrain follows road** reshapes the ground on both sides with a 1–40 m blend. Start at 10 m. **Height offset** adjusts free points. Snapped ends keep their elevation. Turn both options off for a bridge. See [terrain editing](../terrain/).

In **Edit spline & textures**, pick a replacement for each material from the profile or shared texture folders. Texture changes and newly generated profile lanes create a separate `.sli` beside the original on save. Include the new profile and its textures with the map.

## Add streetlights

Use **Attached objects** for lamps that follow the road. For a straight or curved row of independent objects, use [Object line](../objects/#object-line).

1. Select a section and open **Edit spline & textures → Attached objects → Choose object…**.
2. Pick a lamp. Try a start of 5 m, spacing of 30 m and a side offset just beyond the kerb. Set height and rotation. Left and right follow the spline direction. **Both** rotates the opposite row by 180°.
3. Use zero spacing for a single lamp per side or zero range to use the remaining length. Click **Attach to spline**. Check the preview with attached objects visible.
4. **Extend streetlights** continues an existing row around bends and across linked tiles with the same profile. Load all linked tiles. For a gap, enable it on the last section that needs lights. A road without a row needs the first lamp placed manually.

Find an attachment by filename and distance. **Detach** keeps independent scenery. **Delete** removes it. **Detach all here** and **Delete all here** affect the selected row on this section. Save all writes these changes together.

Deleting a spline also removes its attached scenery on that section. If a row continues onto another section, the other section keeps its objects. To keep the scenery as independent objects, cancel the deletion and choose **Edit spline & textures → Attached objects → Detach all here** for each row first.

If you restore a deleted section in **Pending changes**, Studio releases any replacement snaps that would occupy the same ends. Both sections stay in place. Check for overlap before **Save all**.

## Change the lanes on one section

Select a saved spline and open **Edit spline & textures → Paths on this section**. Use **−** and **+** to move each road or pedestrian path sideways, change its height or change its width. Choose **Forward**, **Reverse** or **Both** relative to the spline direction.

**Save all** creates a separate profile for this section. Other placements keep using the original profile. Path numbers and lane rules stay in place. Check the connections at both ends and review trips using this section, especially after reversing a path. Include the new profile with the map.
