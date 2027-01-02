---
title: "Modular bus stops and attachments"
description: "Build bus stops and attach scenery to objects or splines across tiles."
---

A bus stop can have a pole, flag, timetable case and several route plates. The visible sign and the stop cube serve different purposes. Edit the sign for passengers to read, and the cube for the stop settings.

## Build a stop

1. Place a post from **Objects**. Select it and open **Assembly → Add part…**. Choose a flag from the parent folder.
2. Use the attachment point arrows to move the flag between sockets. Check the rotation in degrees. Tile version 11 supports heading. Versions 12–14 also support pitch and bank.
3. Use **Select parent** to return to the post. Add the timetable case and route plates. Select any part in the viewport or assembly list and use **Focus part** if it is hard to see.
4. Edit labels in **Part**. In Bowdenham's London pack, the name, destinations and routes can be separate plates. At the Oxford stop at Wotton High Road, the flag holds four route fields and the timetable uses a separate case.
5. Choose **Whole object** to move everything together. **Ctrl + C** on any attached part copies the local assembly. **Ctrl + V** places an independent copy with its labels and rotations.

**Replace part…** keeps existing label slots. If the replacement needs more, add it separately and remove the old one. Remove children first. Parts with linked variables or rules may be protected.

## Remove a bus stop

Select the post or choose **Whole object**, press **Delete** and check the number of attached parts. Choose **Delete with parts** to remove the post, flag, timetable and route plates together. **Pending changes → Restore** brings the assembly back before **Save all**.

If you only need to remove a plate, select that part and choose **Remove…**. If Studio reports a protected link, check the object IDs in the message before changing a controller or rule. A separate stop cube stays on the map when you delete the sign.

## Join existing scenery

Select the object you want to attach. In the **Object** panel, find **Join object**. The parent can be on any loaded tile, including a neighbouring tile. You can use new placements and finished road drafts immediately. Press **Esc** to cancel picking.

- **To object** — Click the parent, then choose its attachment point. A flag snaps to the selected socket on the post. If the parent has no sockets, Studio uses its origin.
- **To spline** — Position the object where you want it, then click the road section beside it. Studio calculates the distance along the road, sideways offset, height and relative rotation from the object's current position. If the object lies beyond the section, Studio uses the nearer end.

For a streetlight, adjust **Along** to move it down the road, **Side** to move it towards or away from the kerb, and **Height** to raise or lower it. All three use metres. Enable **Follow slope and bank** to tilt the object with the road. To place a whole row, use [Attached objects on the spline](../roads/#add-streetlights).

Choose **Detach** to release a join. **Save all** stores the attached object in its parent's tile file. For a cross-tile join, Studio removes the original loose placement from its old tile and keeps its ID, labels and rules.

## If a join is unavailable

- Load both tiles in [Settings → Surroundings](../settings/) and check that neither is marked for deletion.
- Native joins require tile versions 11–14. Both tiles must use the same rotation format. Version 11 stores heading only. Versions 12–14 also store pitch and bank.
- Unlink the object's controller before moving it between tile files. Registered entry points and objects that already have dependants cannot become children.

## Change a signal head

Select the head in the object inspector. Use **Replace part…** to change its model and keep its controller link. **Unlink controller** disconnects the head and leaves it mounted. **Remove…** removes the head and its link, leaving the bracket, post, other heads and timings intact. Remove any parts attached to the head first.

To change the signal it follows, [assign the head to a channel](../traffic-lights/#assign-the-physical-lights).

## Manage links from other tiles

Select the parent object or one of its parts. In the **Object** inspector, choose **Linked tiles…**. Studio lists links from other tiles, even unloaded ones. Each row shows the tile, parent and child IDs, link type and model. A signal head can have two separate links. **Socket** attaches it to a post and **Controller** connects it to a junction.

- Choose **Unlink** on a **Socket** row to detach the part at its current position. Its labels and attached parts stay with it. On a **Controller** row, **Unlink** clears the controller connection and leaves the mounting in place.
- To transfer a link, enter the unique ID of an existing, independent object in **Replacement object ID**, then choose **Reparent** on the relevant row. For a socket, check that the new parent has the same attachment point. Studio moves the part and its children to the new parent's tile file.
- To clear every link still open in the list, choose **Unlink all remaining**. This leaves any pending transfers in place.

Check the pending rows before deleting the old parent. Press **Ctrl + Z** to undo a change or **Ctrl + Y** to redo it. Choose **Save all** to update the affected tiles.

## Configure the stop cube

Select the cube and review its name, maximum and minimum boarding passengers, alighting weight, platform length in metres, side and subname. The alighting weight is relative to other stops. Side **0** uses the map's kerb side, **1** the opposite side and **2** both.

You can [use a new or pasted cube on a route](../routes/#use-a-stop-before-saving) before saving it. For a coordinated rename use [Services → Bus stops](../routes/#edit-a-stop) and choose **Update timetable references**. Check the [HOF](../hof/) and any separate flag labels too.
