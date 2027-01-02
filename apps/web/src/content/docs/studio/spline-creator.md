---
title: "Spline creator"
description: "Trace a road or paved area from an overhead photo, set its scale and add textures, kerbs and paths."
---

Choose **Map → Spline creator…**. Enter an **Asset name** such as **Station approach**. You can draw freehand using the grid or trace a photo. Use an image you have permission to work from.

## Match a photo to the map

1. In **Photo**, choose **Import…** for an overhead image. If you already aligned one in [Background references](../roadmaps/), choose **Use map photo** to keep that alignment.
2. Find two landmarks a known distance apart. For example, if a bay is 18 m long, enter `18` in **Distance (m)**, choose **Mark two points** and click each end of the bay.
3. Choose **Set scale**. The first mark stays fixed. Any existing trace points move with the new scale, so check the fit before you draw paths.
4. Adjust the east and north offsets in metres, width as a percentage of one tile, clockwise rotation and opacity. Use **Pan** to drag the view and the wheel to zoom. Turn **Pan** off to draw.

## Choose the shape

Under **Trace**, choose the output that matches what you want to build.

- **Open road** creates a reusable `.sli` profile. Set **Road width (m)** and click along the centre line in travel order. Try **Smooth bends** for a curved approach. For just the profile, leave the canvas empty and choose **Save asset** after setting the finish and lanes. You can then [draw a road](../roads/) with the profile.
- **Closed surface** creates a flat scenery object with a `.sco` file and an `.o3d` mesh. For a bus station apron, click around the perimeter with at least three points. Click the first point again or choose **Close outline**. Avoid crossing the outline over itself.

Drag points to adjust them. **Insert** adds the next click to the nearest segment. Select a point and choose **Remove point** to take it out. Use **Snap to blue map endpoints** to meet existing roads or **Snap to 25 cm increments** for regular spacing. Check tight bends and short edges in the preview.

## Finish the surface and add paths

In **Finish**, set the surface height. Kerbs extend outside the surface, so leave space around the edge. Set kerb height to zero for a plain edge. Choose **Texture…** for a material image or **Use solid colour**. A smaller value for metres per repeat tiles the image more often. Adjust the clockwise angle to line up markings.

Under **Paths**, choose **Add traffic** or **Add footpath**.

- For a road, set the path width, offset and direction. Positive offsets are to the right as you look along the trace. For a two-way, 7 m wide road, try two 3.5 m lanes at offsets of `-1.75` and `1.75` m. Set one to **Forward** and the other to **Back**, following the map’s traffic side.
- For an apron, choose **Draw** on a path and click its centre line in travel order. Connect the ends to the approach and exit lanes. Choose **Edit outline** to work on the perimeter again.

## Save and place

Choose **Preview native asset** and check the kerbs, texture scale and lane positions. **Save asset** immediately creates a new folder inside your map’s own `Map_…` folder under `Splines/neoSTUDIO` for a road or `Sceneryobjects/neoSTUDIO` for a surface. The reference photo stays out of the asset.

**Save & place** also adds the traced shape to the map. Keep the required tiles loaded. Check the ground height and [AI path connections](../ai-paths/) before **Save all**. Undoing the placement leaves the new asset in the library.

To adjust a saved design, choose **Reopen…** in Spline creator or **Reopen trace…** beside the asset in the library. Keep `trace.json` and any `original.png` texture source with your working files. Each save creates a new asset, so check which version your map uses before [packaging it](../map-bundler/).
