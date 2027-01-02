---
title: "Roadmaps and OpenStreetMap"
description: "Export maps with optional bus stop markers and load an OSM reference."
---

Choose **Tools → Create roadmap** for a north-up view of vehicle lanes and junctions across the map. It includes pending roads and skips tiles queued for deletion. You can export a draft before saving the map.

## Export a map

1. Leave **Show bus stops** on for a service map. Turn it off for a clean street layout. The setting lasts until you close Studio.
2. Choose **SVG** for scalable lines, **PNG** for a lossless image or **JPEG** for a compressed copy. Raster output is up to 4096 pixels on the longest side.
3. Choose a new filename and check the result for missing tiles or assets. For matching versions with and without stops, toggle the markers and export again. The framing stays the same.

For a colour-coded network map, a single trip over the road layout or a station-by-station diagram, use [Route previews](../routes/#preview-a-route-or-export-the-network).

## Align a background image or OSM extract

Open **Map → Background references**. Choose **Image** for a PNG or JPEG, or **OSM XML** for a local .osm or .xml extract up to 64 MiB. No account or API key is needed. Studio works offline.

Use a known junction to set the east and north offsets in metres. Check a second junction for scale and rotation. A picture at 100% spans one tile in width. Adjust **Image opacity** to see existing roads through it. Choose **Align** to redraw over loaded terrain. Use **Align** again after loading another area. **Done** leaves the guide visible and **Clear** removes it. The guide lasts for the current map session.

To trace a road profile or paved area over the aligned image, open [Spline creator](../spline-creator/) and choose **Photo → Use map photo**. For an area of roads or elevation data, see [Real-world roads and terrain](../real-world/).

## Turn an OSM way into a road

1. Select a road under **OSM roads**. The selected way turns cyan.
2. Check that the whole way is on loaded tiles. Choose **Create editable road** and pick a .sli profile from the installation’s Splines folder.
3. Drag the imported waypoints in **Draw road**. Check gradients, traffic direction and the joins before **Save all**. The import uses 2–256 distinct points and leaves junctions, lanes and road type choices to you.

For a quick single-tile outline, **Tools → OpenStreetMap** still opens the original viewer. World-coordinate maps use the OMSI grid. Local maps centre the extract on the starting tile.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
