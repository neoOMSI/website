---
title: "Real-world roads and terrain"
description: "Check a location in Google Maps, import OpenStreetMap roads and preview terrain from Copernicus or local LiDAR files."
---

Load the tiles around your work area and open **Map → Real-world roads & terrain…**. Start with one junction. If you want real ground heights, preview them before creating the roads.

The coordinates describe the **centre of the current tile**. On a local map, enter WGS84 latitude and longitude in decimal degrees. Use a minus sign for longitudes west of Greenwich. On a world-coordinate map, Studio calculates the centre from the tile grid. You can work with local files without changing the map’s [World coordinates setting](../maps-tiles/#check-native-map-settings).

## Check the location in Google Maps

On **Google Maps**, enter a place or address and choose **Search**. To check the tile centre, choose **Open coordinates**, **Satellite** or **Street View**. These open Google Maps URLs in your browser and send the search terms or coordinates to Google. The browser view is for reference. Studio imports no Google imagery or elevations.

The standard links need no API key. For an optional Maps Embed API viewer, set the `NEOSTUDIO_GOOGLE_MAPS_KEY` environment variable to your own browser key before starting Studio. Tick **Use Maps Embed API** and choose a view. The embedded view also opens in a separate browser window or tab. Leave the option off to use ordinary links.

## Preview ground heights

On **Elevation**, choose a source.

- **Download Copernicus GLO-30** requests the elevation tile covering the centre. Copernicus surface heights can include roofs and trees. You can also use **Load GeoTIFF…** with a local Copernicus `.tif` in WGS84 (EPSG 4326).
- For ground heights in England, try a local UK Environment Agency LiDAR digital terrain model. Choose **Load GeoTIFF…** and select a `.tif` in British National Grid (EPSG 27700). Check alignment against known features, as the grid conversion is approximate.

Use a single elevation band with heights in metres. A colour image of a hillshade cannot supply heights.

1. Start with **All visible tiles** off to edit the current tile. Turn it on for a continuous area across up to 100 visible tiles.
2. Set **Blend edges (m)** to ease the outer edge into existing terrain. The default is 10 m. Use **Height offset (m)** to shift elevations up or down, and **Smooth heights** to soften local variations.
3. Choose **Preview terrain**. Check the height range, the number of changed samples and the west-to-east profile through the current tile. Samples outside the source or missing data keep their existing heights. If the coverage looks wrong, check the coordinates and source file.
4. Choose **Apply terrain**. Inspect joins, bridges and existing buildings at ground level. **Undo** reverses the import. You can [sculpt the ground](../terrain/) before **Save all**.

## Create roads from OpenStreetMap

1. On **OpenStreetMap**, set **Half-width (m)**. A value of `150` gives a square 300 m across. **Get roads** sends that area to Overpass. For offline use, choose **Local OSM XML…** and open a `.osm` or `.xml` extract up to 32 MiB. If the request is too large, try a smaller area.
2. Tick individual road sections. **Connected** adds ways sharing nodes with the selected network. **Select class** adds ordinary roads of that type. Check the selection count across pages.
3. Use **Preview on map** to check up to 100 selected sections. This replaces the current [background reference](../roadmaps/) overlay. Reopen the tool on the same tile to continue.
4. Choose **Select spline…** for each selected road class and pick a `.sli` profile under the installation’s `Splines` folder. Match the width, direction and number of lanes. You can [make your own profile](../spline-creator/) first.
5. Load the whole road and choose **Create spline drafts** for up to 32 ways at a time. Each needs 2–256 points. Inspect the [editable roads](../roads/), gradients, junctions and [AI paths](../ai-paths/) before **Save all**.

Studio uses node elevations where supplied, followed by loaded elevation data and then existing map ground. The height offset applies to tagged and raster heights. Bridges and tunnels need explicit heights at every point. Deselect sections with missing heights and build those separately.

Credit © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) when sharing derived work. Check the terms and attribution requirements for your elevation and asset sources too.

## Data sources

- Check [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) or the [Maps Embed API](https://developers.google.com/maps/documentation/embed/embedding-map) before configuring a browser key. Keep the key out of map files. Follow the [Google Maps Platform terms](https://cloud.google.com/maps-platform/terms) for reference use.
- The [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) supplies the selected roads. For repeated work in the same area, use a local XML extract.
- Review the licence and credit requirements for [Copernicus DEM](https://registry.opendata.aws/copernicus-dem/) or the [Environment Agency composite terrain model](https://www.data.gov.uk/dataset/01b3ee39-da3f-47b6-83da-dc98e73a461f/lidar-composite-digital-terrain-model-dtm-1m) before distribution.
