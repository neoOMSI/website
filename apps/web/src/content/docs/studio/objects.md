---
title: "Scenery and assets"
description: "Import OBJ and FBX scenery, place or replace objects, edit labels and find missing assets."
---

Use **On map** to find an existing placement. Open **Asset library → Objects** for installed `.sco` files or **Asset library → Splines** for `.sli` files. The library includes assets the current map has never used.

## Find and place a model

1. Search by filename or folder using words in any order. Follow the link to results in the other tab if a junction turns out to be an object.
2. Pick a thumbnail and click a road or terrain. Each click places another copy. An orange marker stands in for missing preview geometry.
3. Adjust the latest placement in the panel or click an earlier one to move it. Use **Remove last object** for a misplaced copy. **Done** returns to the map with placements pending.
4. To reuse a placement's model, choose **Show in Objects** or **Show in Splines**. **Replace object** changes a model while retaining the ID, position, labels and rules. Check its height, attachment points and label slots.

## Import an OBJ or FBX

Use **Import OBJ / FBX…** for static scenery such as shelters, buildings and signs. Studio converts the model once. Players can load the finished map in neoOMSI without installing Studio or keeping the original OBJ, MTL or FBX files.

1. Open **Asset library → Objects → Import OBJ / FBX…** and choose the model. Press **Esc** or **Cancel** to stop preview preparation.
2. Check the dimensions in the preview. For **OBJ**, match **Model units** (m, cm or mm) and **Up axis** (Y or Z) to your export. For **FBX**, Studio reads the file’s units and axes. Leave the extra scale at **1×** unless the size is wrong.
3. Check colours and textures. Keep an OBJ’s `.mtl` file beside it and preserve the relative paths to its images. FBX can use embedded images. If Studio reports a missing or unsupported image, it uses the material colour. Check the image path and try the import again.
4. Turn on **Centre on ground** to put the origin at the centre of the model’s base. **Box collision** adds one solid box around the whole model. Leave it off for an open shelter if you need to walk through it.
5. Choose **Import**, select the new object and click the map to place it. Move or rotate it like any other scenery object.

Studio imports static geometry and base colours or textures. Animations, rigs and advanced shaders do not carry over. A bus imported this way is a scenery prop. For driveable buses, see [vehicle mesh support in neoOMSI](/docs/v0-5/compatibility/#obj-and-fbx-support).

### Share or update an imported object

Importing `Shelter.obj` into a map whose folder is `Example` creates the following files under your OMSI 2 installation. The `texture` folder contains any images Studio imported.

```text
Sceneryobjects/neoSTUDIO/Map_Example/Imported_Shelter/
  Imported_Shelter.sco
  model/Imported_Shelter.o3d
  texture/
```

Studio creates these files immediately. Undoing a placement leaves the asset in the library. Importing the same model again creates a new folder such as `Imported_Shelter_2`. Use **Replace object** to switch an existing placement to the revised model.

When sharing the map, include the entire generated object folder at its original path if you have permission to redistribute it. In [Map bundler](../map-bundler/#choose-what-to-distribute), choose **Complete package** and check the folder is included. **Map only** leaves out `Sceneryobjects`.

For a manually authored object, see [OBJ and FBX scenery in neoOMSI](/docs/v0-5/creators/map-creators/#obj-and-fbx-scenery).

## Reuse folders and recent assets

Click the star beside a folder or an individual asset, then select **Favourites**. A favourite folder appears once with its full path and asset count. Click the folder to browse it in **All**, or search in **Favourites** to include assets inside its subfolders. Click the star again to remove the bookmark. Removing a folder bookmark leaves individual stars intact.

The top level of **All** shows the four most recent choices. **Recent** lists up to 16 for each of **Objects** and **Splines**, newest first. Type in the search box to filter that list. Studio remembers paths between sessions and hides missing assets after **Refresh**.

Studio stores stars in `neostudio-favourites.json` and history in `neostudio-recent-assets.json` alongside your [local preferences](../settings/#logs-and-discord). Neither list changes the map.

## Object line

Use **Object line** for a straight or curved row of trees, bollards or fence posts. To keep a row attached to a road as you edit it, [attach the objects to a spline](../roads/#add-streetlights).

1. Open **Tools → Object line…**. If you already have a model open in **Place object**, choose **Object line…** there to reuse it. You can also pick a model in **Asset library → Objects** or choose **Browse…**.
2. Set **Spacing (m)** between object origins. Studio measures this distance horizontally. Each object follows the ground, so use **Height above terrain (m)** to raise or lower the row.
3. Leave **Align to line** on to face along the row. Set **Rotation offset (°)** to `90` to face sideways. Turn alignment off to give every object the same fixed **Heading (°)**.
4. Choose the shape. Check the length and object count in the preview. Press **Esc** to cancel.
   - **Straight** — Click the start, move the pointer and click the end to place the row.
   - **Curve** — Click the start and end, then move the pointer to bend the row. Click a third point on the bend to place it. Studio measures spacing along the curve. With **Align to line** on, each object turns to follow the bend.
5. Draw another row or choose **Done** to [move or rotate the last row as a group](../controls/#transform-a-group). Click one object to edit it separately. **Ctrl + Z** undoes the whole placement in one step. The objects stay editable before **Save all**.

The first object sits at the start. At 14 m spacing, a 56 m line places five trees. Extending the line to 60 m leaves 4 m clear after the last tree.

[![Object line preview with five trees, a 56 m guide and spacing set to 14 m](/docs/studio/object-line.png)](/docs/studio/object-line.png)

A row needs at least two objects and can contain up to 1,000. If it crosses a tile boundary, load the tiles along the row first. If a placement falls on an unavailable tile, Studio places nothing. Load the tile or shorten the row, then try again.

## Signs and materials

In **Object labels**, use `@` for a line break. A direction sign might read `Town centre@via Station`. Route helpers show their text from the readable side. For a plate attached to a pole, select the [individual part](../attachments/).

For a model using `[matl_freetex]`, enter a local **Texture filename** from its texture folder. For example, a Bowdenham bridge uses `Shadow_01.dds`. Invalid names leave that material transparent.

## Set the barrier detection distance

Select a moving barrier in **Advanced** mode. In the inspector under **NEO / PLANNED**, enter a **Barrier approach distance** greater than zero and up to 5,000 metres. Leave the field blank to restore the default. **Save all** stores the distance for that placement in `global.neo.cfg`.

A compatible neoOMSI build measures from the vehicle’s front to the start of the controlled lane. If several gates share a controller and channel, the longest applicable distance wins. [Test the approach in Studio](../service-simulation/#watch-the-signals), then check the gate’s movement in the game. For a traffic light, use [Approach (m)](../simulation/) in the signal editor.

## Check materials in daylight and at night

Choose **Settings → Rendering → neoOMSI Lite**. In [Time & weather](../settings/#compare-light-at-different-times), enable **Streetlights after dusk** and compare **Afternoon** with **Night**. Look for lit windows, glowing signs and highlights on glass. Where the model provides them, Studio previews night textures, lightmaps, bump maps and masked reflections. Lights that depend on a custom switch may stay dark.

## Preview a departure board

Find a board on the map and set **Time & weather** to a few minutes before a scheduled departure. An active [Chrono preview](../chrono/) supplies the date. Supported boards can show the line, destination and wait using the timetable, including pending edits. Studio supplies up to 32 departures in the next two hours.

If the board is blank, check that its controller link (`[varparent]`) points to the stop cube. Without a controller link, Studio uses the attachment parent. Check that the service runs on that date and calls at the stop. The asset library preview has no timetable.

Studio takes a snapshot of supported scenery scripts each preview minute. It runs initialisation and one frame for text, texture choices and drawing. Missing fonts or unsupported script commands can leave a panel blank. [Test in neoOMSI](../settings/#test-the-current-map-in-neoomsi) to check continuous animation and sound.

## Swap an object texture

Work on the base map. If you’re viewing a [Chrono event](../chrono/), return to the base map first. Select a placed object, including an unsaved placement, and choose **Swap texture…**. Pick the original texture, then choose **Browse** to select its replacement.

Give the replacement a unique filename. Studio looks in the object’s `Texture` folder first, then beside the object file, then in the shared `Texture` folder. If the same name exists in two locations, the first match wins.

- **Create OMSI 2 variant** stages a separate SCO with a free texture. The placement keeps its mesh and uses the chosen image. This option needs an unlabelled object with a unique static material. Check the object's licence before distributing a variant.
- **Apply for neoOMSI** previews the replacement on this placement. Other copies keep their original appearance. **Reset** clears the selected override. Studio stores the placement ID, object path and texture names in `global.neo.cfg`. A compatible neoOMSI build applies the swap only to that placement and keeps the original if the replacement is missing or unreadable. Include the replacement image with your map.

Check the result in the viewport. **Undo** reverses a pending change. Choose **Save all** to keep it. Neither method overwrites the source texture.

## Import barrier distances

When you open a base map, Studio asks **Import barrier distances?** only if `neostudio.neo.json` contains distances missing from `global.neo.cfg`. Choose **Import distances** to stage them or **Not now** to leave them alone.

If the prompt also lists conflicting distances, choose **Import missing only** to keep existing values or **Import all and replace conflicts** to use the older ones. **Save all** writes the changes to `global.neo.cfg` and leaves the original JSON file intact.

In a compatible neoOMSI build, the distance is measured from the front of the approaching vehicle. For example, a 12 m setting requests the gate when the front reaches the 12 m mark. Allow time for the gate to open. For traffic lights, edit the native **Approach (m)** field under **Smart traffic lights → Signals**. [Test the detector](../simulation/) by sending traffic down its approach.

## Remove or hide

Press **Delete** and check the ID and tile before confirming. **Pending changes → Restore** recovers the placement. Remove or detach dependent parts first. Studio checks for linked parts on other tiles too, including unloaded tiles. If a link from another tile blocks deletion, [open Linked tiles…](../attachments/#manage-links-from-other-tiles) on the parent and find the reported ID. Unlink the child or choose a new parent, then retry the deletion. Deleting an entry point also removes its spawn record on save. Check timetable and Chrono references.

To hide a folder temporarily, open **Tools → Asset library → Hide folder**. Its placements and attached parts leave the view and selection. Subfolders have their own visibility. Use **Hidden** or **Show all folders** to restore them.

## Check a map before sharing

Use **Refresh** in the browser or **Rescan** in the library after installing assets. **Used on map** counts direct references, including drafts. A repeating spline attachment counts as one row. Object line creates individual placements. **Missing** finds unavailable files, including missing models and textures from Studio imports. **Export report** lists references, counts, tiles and skipped entries. Check nested models, textures, vehicles, Chrono overrides and distribution permissions separately.

For a ZIP with installation instructions and a dependency list, open [Map bundler](../map-bundler/). It includes pending edits. Review potential file replacements before distributing the archive.

## Scatter trees and scenery

Choose **Tools → Asset spray** and add one or more scenery files with **+ Add scenery**. Set the radius, number of objects per dab and minimum spacing. Drag on terrain. A higher spacing or a crowded area can leave fewer objects than requested. **Random rotation** varies the heading. The individual object placement tool has the same option.

**Eraser** removes pending brush placements within the radius. Joined objects and saved scenery are protected. For those, use the normal selection and deletion controls.

## Select an area

Choose **Tools → Box selection**. Enable **Objects**, **Splines** or both, then drag a rectangle around placement centres. Hold Ctrl to add to the selection. Check the highlighted group before moving, copying or deleting it. The rectangle can include items behind buildings.

## Change text on several signs

Open **Tools → Replace matching objects**. Choose **Selection**, **Tile** or **Map**. Under **Sign and scenery text**, enter the original text and replacement. Matching is case-sensitive. Choose **Preview changes** and check the total, including any results beyond the first 30 shown. **Apply all text changes** stages the whole list. Review the signs before **Save all**. Studio skips numeric values, new placements and stop cubes. Use [Replace stop](../routes/) for bus services.
