---
title: "Passenger groups and waiting positions"
description: "Check where passengers can wait, organise installed models and plan the passenger mix on a trip."
---

## Check a stop

Open **Services → Bus stops…**, select a stop on the map or in the list and switch on **Show waiting positions**. Studio checks nearby shelters and People markers against the stop's platform length, side, height and kerb. If there is no matching lane, it uses the stop heading.

| Marker | What to check |
| --- | --- |
| Blue square | A seat. Check that it lines up with the bench. |
| Green circle | A standing space. Check that it is clear of the road and shelter walls. |
| Amber | The same place also matches another stop. Check the two platform lengths and sides. |
| Red | Studio excluded this position. Select it to see why. |

Arrows show which way people face. Select a position on the map or in the list to identify the object supplying it. If places overlap a neighbouring stop, check the stop cubes and move the shelter or People marker as needed. Use **Simulate stop…** to see boarding and alighting. Its passenger cap is separate from the count of available places.

These positions come from stop scenery. They do not create groups of pedestrians standing outside shops or schools.

## Build a passenger group

1. Open **Services → Passenger library… → Models & groups**.
2. Under **Map groups**, enter a name such as `Schoolchildren` and choose **Add**.
3. Search installed models by pack, model or age band. The age suggestion comes from the model's `[age]` field. Check the preview and choose an outfit under **Clothing** if available.
4. Select **Add to group**. Repeat for the other appearances you want.
5. Select a standard OMSI 2 model and choose **Set as fallback** if the group uses an optional pack.

Use **Save groups** to keep a local copy for other maps. This updates local groups with matching names. **Import groups** keeps any groups already on the destination map. Use **Save all** to save pending map edits.

## Add people away from bus stops

For a market, station forecourt or shop entrance, choose **Services → Gathering areas**. These people are separate from the queue at a bus stop.

1. Choose **New area**, name it and click at least three corners on the pavement. The outline closes automatically. To move a corner, choose its number and click the new position.
2. Set **Max people**, **Arrival (s)** and **Stay (s)**. For example, one arrival every 15 seconds with a 60-second stay usually gives you about four people. The maximum limits how many can be present at once.
3. Enable **Use compatible seats** to use available seat positions. Other people stand inside the outline. Choose days, arrival hours and optional passenger groups. Equal start and end times mean all day. For an overnight period select the day it starts.
4. Choose **Preview** to watch arrivals and departures. Use **Back to edit** to adjust the outline, then **Apply** and **Save all**.

Studio saves these areas in `global.neo.cfg`. On a compatible neoOMSI build, pedestrians can stand inside the area or use suitable free seats. Test at a time when the area is active, with pedestrians enabled. A gathering area creates no bus stop or boarding demand.

## Plan a school run

Open **Services → Passenger library… → Demand** and choose a trip with stop links. Select **School days**, enter the boarding window, then choose **Board at** and a later stop under **Travel to**. Stops the trip passes without calling are excluded.

The start time counts and the end time is excluded. For an overnight service, split the window at midnight. For example, use 23:00–24:00 for the first day and 00:00–01:00 for the next day. Choose the matching day type for each window. Two rules for the same trip, stops and day type must have separate time windows.

When several day types match, neoOMSI gives public holiday rules first priority, then school days or school holidays, then weekday, Saturday or Sunday rules. An everyday rule covers the remaining dates.

Give Schoolchildren a weight of `3` and Commuters a weight of `1`. **Mix preview** shows 75% and 25%. These weights describe the mix of passengers, independently of how many people board. Choose **Add rule** or select an existing rule and choose **Update rule**. Check the rules again after changing a trip or replacing a stop.

A compatible neoOMSI build applies the weights to passengers matching the trip, boarding stop, destination, day and boarding window. The percentages are chances, so a small group may look different on each trip. To limit how many can board, [set the maximum for the line at that stop](../routes/#edit-a-stop).

A late bus keeps its scheduled passenger limit. If two lines share a terminus, passengers assigned to one line wait for that service. In multiplayer, use compatible builds on the host and clients. Older clients can still pick up unrestricted passengers, but they cannot tell the host which line they are running.

If a model or outfit is missing, the game can use the group’s fallback. A group with no usable members falls back to the usual passenger selection.

## Check dependencies before sharing

Open **Packs** to review required and optional packs and missing appearances. Select **Rescan** after installing a pack or changing neoOMSI's passenger model setting. **Require RealisticPax** records the requirement in `global.neo.cfg` on **Save all**. A compatible neoOMSI build checks that the pack is installed, enabled and contains a usable base model. If a map refuses to load, install the current pack and select RealisticPax in the game’s passenger settings. On a dedicated server, set `models` under `[passengers]` to `realistic` or use `auto` with the pack installed. A fallback appearance cannot satisfy a mandatory pack requirement.

Studio saves references to packs, models and clothing. Some passenger packs are payware. List the dependencies and let players install their own copies. Keep the models, textures and previews out of your download.
