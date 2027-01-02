---
title: "Chrono events"
description: "Preview dated map changes and plan temporary closures, diversions and service changes."
---

Use **Map → Chrono…** to see a map on a particular day or save temporary changes for that period. You can switch between the base map and an editable event while changes are pending. Studio checks the changes and keeps each version separate. If a switch fails, the current edits stay open. In a preview without a target event, choose an event for that date or undo the preview edits before leaving. The label above the map tells you which version you are editing.

## Check a date

1. Enter a **Preview date** as `YYYY-MM-DD`. Orange events run on that day. Use **−1 day** and **+1 day** to check either side of a change.
2. Select **Preview date** to inspect the combined map. To make changes, choose an event and select **Edit event** before you start.
3. Reopen **Map → Chrono…**. Under **Current view**, check the service changes and search for a stop, road, object, tile or ID. Select a result to locate the change.
4. Run **Check stop & lane references** to find trips using a missing stop and links that refer to a missing lane. Check the affected trips in [Route previews & checks](../routes/).
5. Choose **Base map** to return to the permanent layout.

Chrono applies active events in the order shown. When two folders supply the same trip file, the later one wins. A later event can bring back a suspended line. Check the warnings for overlapping changes.

## Find changes on the map

When **Current view** lists changed objects or splines, turn on **Show changes on map**. A green **+** marks an addition, an amber diamond marks an edit and a red **×** marks the former position of a removed object or spline.

The markers cover loaded tiles. To check a missing stop, search for its ID in **Current view** and select the removal in the list. Studio takes you to its old position even though the stop is gone.

## Create a temporary diversion

For example, a road closes from Friday through Sunday and the 400 needs a temporary stop.

1. Choose **New**, enter an event name and choose an unused folder name. Set **First day** to Friday and **Last day** to Sunday. Both days count. Leave one date blank for an open-ended event.
2. Set the preview date to a day inside the event and choose **Create & edit event**. To reuse an existing event, select it, choose **Duplicate** and give the copy its own dates and folder. Avoid overlapping dates if the copy would add the same placements twice.
3. Place barriers with the object tool and use [lane rules](../ai-paths/) to close the affected road. A barrier model alone does not reroute traffic. For changed scenery, hide the original by deleting it in the event and place a replacement. Permanent geometry changes belong on the base map.
4. In **Services → Route editor…**, check the affected trips and divert them through the temporary stop. Review the timings in **Services → Timetable editor…**. Use **Map → AI vehicle list…** to change the fleet for the event.
5. Choose **Save all**. Studio writes the event under `Chrono` and reopens the base map. Preview Thursday, Friday, Sunday and Monday to check the change starts and ends correctly.
6. Use **Map → Launch in neoOMSI…** from a dated view to test that date. Change the date in Chrono first if you want to test a different day.

To withdraw an entire line, enter its timetable name in **Suspend lines**. Separate several names with commas. A replacement timetable in the same event can still run. For a diversion that keeps the same service, edit its trips and timings instead.

## What stays on the base map

Edit terrain, water, map settings, entry points, HOF files and new asset definitions on the base map. A dated event can use existing assets, replace object types and labels, hide placements and change path rules. Chrono cannot move an existing object or reshape an existing spline in place. Studio stops the save if an edit cannot be represented safely.

To bring scenery from a different map or date into this one, use [Import & compare](../controls/#compare-and-import-an-area).
