---
title: "Terrain and textures"
description: "Sculpt hills, align to roads and paint ground layers."
---

Choose **Map → Terrain & textures**. Load the tiles on both sides of your work area. Start with a small brush and low strength. Drag with the left button. Each stroke gives you one **Undo** step.

For an area based on a real location, [preview elevation data](../real-world/) before drawing roads. Check where the imported ground meets surrounding tiles, then use the brushes below for local adjustments.

## Shape the ground

- **Raise** and **Lower** build up or cut away ground. **Smooth** softens sharp changes.
- **Set height** levels a patch to a chosen elevation. Try it for a depot yard, then smooth around the perimeter.
- **Align to road** samples the road under the pointer. Use the vertical offset to place the ground just below the surface.

Right-drag to look around, then release and move the pointer to reposition the brush. Check the result from near ground level as well as from above. Ground-relative objects move with the terrain.

## Fix grass coming through a road

For an entire bend, select the spline and open **Edit spline & textures**. **Terrain follows road** raises or lowers both shoulders to match your road. Increase the blend distance for a gentler slope. Look for buried entrances or raised building foundations before saving.

If the road should adjust to the existing hillside, choose **Follow terrain** while drawing. For a visible crack exactly along a tile edge, start with [Match neighbouring terrain](../maps-tiles/).

## Paint a surface

1. Check the ground layer list. Layer 0 is the base for the whole map. Select a higher layer or choose **New layer**.
2. Choose ground and detail textures and adjust their repeat counts. Layer definitions affect every tile that uses them.
3. Use **Paint** to add coverage. **Erase** removes coverage from that layer to reveal what lies below.
4. Check the edges in the viewport. Only the last unused layer can be deleted, which preserves existing mask indices.

**Save all** writes the edited height grids, layer definitions in `global.cfg` and tile masks under `texture/map`. Include these files and the textures when sharing the map.

## Add or remove water

Centre the tile and open **Map → Water**. Confirm the filename, enter a surface height in metres and choose **Set water level**. Sculpt the bank below that elevation to expose the water. For a lake across a boundary, use the same level on both tiles. **Remove water** stages removal for that tile. Review the result before **Save all**.

Studio writes a single level across the tile. Setting a new level replaces any slope in an existing four-corner surface. Other water formats are protected.
