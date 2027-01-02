---
title: "Your first edit"
description: "Set up neoSTUDIO on Windows, open an OMSI 2 map and recover saved or unsaved edits."
---

These guides cover **neoSTUDIO 1.0.0 for Windows**. Start by making a copy of a familiar map. Try moving a bench near a stop, check the result and undo the change.

## Open a working copy

1. Extract `neoSTUDIO.zip` to a folder on your PC. Run **neoSTUDIO.exe** from that folder. Studio uses maps, scenery, splines and textures from your local OMSI 2 installation.
2. Under **Installed maps**, choose a map. If it’s missing, choose **Open map folder** and select the folder containing `global.cfg`. Once you’ve opened a map, **Recent maps** appears above **All maps**.
3. Choose **Save copy**, enter a new folder name and check the folder above the viewport. Studio opens the copy beside the original. Both maps still reference the same installed assets. The copy keeps the internal name and depot references.

If you use another Steam library, set `OMSI_ROOT` to the full path of the OMSI 2 folder containing `maps` before starting Studio. A valid folder saved under [Map → Launch in neoOMSI](../settings/#test-the-current-map-in-neoomsi) takes priority. You can also pass a map folder or its `global.cfg` as the first command-line argument.

Starting from scratch? [Create a map and add tiles](../maps-tiles/).

## Set up the editor

In the rounded toolbar, click **Map**, **Services** or **Tools** to open a menu. Click another menu to switch straight to it. Use the star beside a command to move it to **Favourites** at the top of that menu.

The dropdown beside **Undo** shows your current [editing mode](../settings/#choose-easy-or-advanced). Studio starts in **Easy** on first use and remembers your choice.

Drag the inside edge of the left or right sidebar to give the map or a panel more room. Studio remembers both widths. Double-click a divider to reset just that side, or choose **Settings → Editor → Sidebar widths → Reset both**, then **Apply**.

## Make a change

1. Choose **Map → Go to…** and jump to an entry point. On the left, choose **On map → Objects** and search by name, label or ID. Select a result to frame it.
2. Click an object in the viewport. If several objects overlap, use **Alt + left-click** to cycle through them. The right panel switches from **Inspector** to **Object**. Try moving a bench a metre east using the **East** field. **Easy** covers position and heading. **Advanced** adds finer steps, pitch and bank where supported, source information and extra metadata.
3. Open **Pending changes**. Check the list before you save, especially after deleting or cutting something. You can switch tools, use **Done**, select new placements and keep editing drafts without writing the map.
4. Press **Ctrl + Z** to undo. Use **Ctrl + Y** or **Ctrl + Shift + Z** to redo. A new edit clears redo. Selection and camera movement keep it available.

## What gets saved?

**Save all** (`Ctrl + S`) writes pending changes across the map, including tiles outside your current view. Finish or remove incomplete drawings first. **Save copy** includes your edits in a separate map folder. Export commands write their own files. To share a map, [create a ZIP with Map bundler](../map-bundler/) and review the required assets.

History belongs to the open map. If you undo a saved change, press **Save all** again to put the reversal on disk. Switching maps or closing Studio clears history.

**Change maps** opens a list. Dismiss it with **Esc** or click outside to keep working. When switching maps or quitting with pending changes, choose **Save all**, **Discard** or **Cancel**.

## Resolve a blocked save

Open **Pending changes → Check edits**. Studio checks private copies, so you can investigate while the original stays untouched. New objects show their parent on the same row. The **Splines** section shows each drawing’s number and profile.

- **Go to tile** takes you to the tile named in a save error. Use the object or spline ID to find the affected placement under **On map**.
- Check the named part if an attachment still controls another object. For links from other tiles, [unlink or reparent the child](../attachments/#manage-links-from-other-tiles) before removing the parent. **Restore** cancels a queued deletion.
- If two roads claim the same end, check [how to release a conflicting snap](../roads/#connect-two-roads).

Run **Check edits** again after the fix. Use **Save all** when you want to write the changes.

## If a save runs out of space

Keep Studio open and check free space on both the map drive and the drive containing `%APPDATA%\neoSTUDIO`. **Save all** needs temporary space beside the map files for both the original and edited versions of the affected files. Studio also writes a backup to AppData before replacing any map files.

If either step fails, your edits stay open. Free space and retry **Save all**. If a file locks or changes during replacement, Studio tries to undo the replacements it has already made. If you see **Rollback incomplete**, open [Map → Backup history](#restore-a-saved-version) and check the files named in the error before saving again.

## Recover unsaved work

Studio keeps one rolling recovery file per map in `%APPDATA%\neoSTUDIO\recovery`. Set the interval under **Settings → Autosave**. **Pending changes → Back up now** updates that same file even with the timer off. If a check fails or the drive fills up, the last successful recovery file stays available. After freeing space, choose **Back up now** again.

After an interruption, reopen the map and choose **Restore**. Studio restores the edits in memory. The previous undo history is unavailable. If you undo a map’s first save, recovery still uses the existing folder. **Discard** clears the recovery for that session.

## Restore a saved version

**Save all** records a set of changed, added and removed files in `%APPDATA%\neoSTUDIO\backups`. The original map and your expansion pack each have their own history, even if two installations use the same map folder name.

1. Finish or undo pending work and close any Chrono preview. Open **Map → Backup history**. Check the map location at the top.
2. Select the save you want to undo. The list shows all the files Studio needs to reverse, including later saves. To undo just your last save, choose the newest entry.
3. Choose **Restore to a copy** to inspect a separate map first. To roll back the open map, choose **Restore this map… → Back up and restore**. Studio takes a safety backup first. If a file has changed outside this history, Studio stops and reports the conflict.

For a single file from an older Studio version, choose **Import .bak to a copy…** and select the original adjacent file, for example `tile_0_0.map-a1B2c3.bak`. Check related files such as `global.cfg` before relying on this copy. This restores one file, so changes spanning several files may need further work.

After you pause editing, Studio checks for common blockers and source changes. Use **Pending changes → Check edits** for a full trial save in a temporary folder. Keep a separate copy of your whole project before major edits.

## Check game compatibility

You can build and edit maps without launching neoOMSI. Choose the formats and features your players can use.

| If you want to… | What to check |
| --- | --- |
| Share scenery or a new road with OMSI 2 players | [Imported models](../objects/) and [traced roads](../spline-creator/) create native assets. Include the generated folders alongside the map. For a texture change, choose **Create OMSI 2 variant** where available. |
| Use neoOMSI features | [Boarding limits](../routes/#edit-a-stop), [gathering areas](../passengers/#add-people-away-from-bus-stops), [reversing bays](../ai-paths/#mark-a-bay-for-reversing) and per-placement texture swaps require a game build that supports them. OMSI 2 ignores these extensions. |
| Publish a map that depends on those features | [Set the minimum game version](../maps-tiles/#name-picture-and-versions), list the required content and [test with the game build your players will use](../settings/#test-the-current-map-in-neoomsi). Older builds may ignore the minimum version. |

## Run your first service

Use [Services → Route editor](../routes/) to connect stops, then [generate a timetable](../timetable/). Try the bus in [Simulation](../service-simulation/). The [HOF editor](../hof/) and [Custom displays](../displays/) can use the staged trips. These map edits follow the same **Save all** and recovery workflow as scenery.
