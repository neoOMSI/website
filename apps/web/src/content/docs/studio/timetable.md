---
title: "Timetables, workings and driver duties"
description: "Estimate stop times, generate return services, schedule vehicles and drivers and resolve clashes."
---

## Keep existing times or estimate new ones

| What you want to change | How to do it |
| --- | --- |
| Move calls to another platform | Use [Services → Bus stops → Replace stop…](../routes/#split-a-through-stop-by-direction). Tick the trips to move. Studio keeps the recorded times and stop rules. |
| Fix the road between two stops | [Retrace the path](../routes/#repair-a-route-after-editing-a-junction) with the same stop cubes in the same order. **Update trip** keeps the running profiles. |
| Add or remove a call | Use **Edit route → Update trip**. Studio fits new calls into the existing time and keeps the stop rules on matched calls. Check that the drive and boarding times still work. |
| Try a different pace | Duplicate a profile with **+ Profile** and run **Estimate times** on the copy. This updates the selected profile’s times and keeps its stop rules. |

## From a route to its first departure

Open **Services → Route editor** and [choose stops in driving order](../routes/). You can include [pending stop cubes](../routes/#use-a-stop-before-saving). Complete the trip to open **Timetable**. Every change stays in memory across tools until **Save all**. **Done** closes the panel. **Save copy** writes a separate map.

1. In **Profiles**, check the trip, line and destination. Use **Edit route** to change the stops or via lanes. Use **Test trip** to preview the selected profile.
2. Check the elapsed times in the stop grid. For example, a bus due at its third stop 8 minutes and 20 seconds after starting has an arrival of `00:08:20`. A departure of `00:08:40` allows a 20-second dwell.
3. Use **+ Profile** to duplicate a profile for peak or school-day service. Rename it and choose **Estimate times**. **Run time %** scales the drive time. A setting of 115 adds 15% to the drive time. **Dwell (s)** sets time at intermediate stops. Check each stop rule before testing the trip.
4. Choose **Generate timetable** and check **Outward trip**. Open **More options** or switch to **Advanced** to change the line file, AI group or vehicle type. The line file controls which timetable receives the workings. The route's line controls the passenger-facing line number.
5. Select the opposite direction in **Return trip**. **First departure**, **Last departure** and **Every (min)** set departures from the start of the outward trip. Return trips can finish after **Last**. Choose the service days and at least one of the two school calendar options. **Daily** selects all of them.
6. Set the [minimum time at each end](#choose-where-the-bus-waits). If the bus should start and finish at the depot, add [automatic depot runs](#automatic-depot-runs).
7. Choose **Generate** for a new timetable. For an existing line, use [Generate update](#update-existing-workings) to retime matching workings or **Generate additional** to add departures. Check the preview before choosing **Add workings** or **Update workings**. **Discard & edit settings** drops the proposal, including any suggested depot trips and profiles.

A trip links consecutive stops using native OMSI station links. Different trips using the same ordered pair of stops share the same path. Changing that path affects every service that uses it. Existing track-based trips keep their native track. Edit their timetable in **Profiles** and **Workings**.

**Estimate times** in Profiles gives you a quick starting point from journey distances and an acceleration, cruising and braking estimate. **Generate** tests the service on the map and compares the result with the saved profile.

If a working already uses the profile, **Estimate times** opens a preview. Compare the original and estimated journey times, the number of departures using the profile and any new or longer overlaps with the next trip. Choose **Save as new profile** to keep existing workings on their current timings. **Replace times** changes every departure that uses the selected profile. **Cancel** leaves the timings alone.

An earlier last departure than the first means the service crosses midnight. Use `25:15` for a departure at 01:15 on the following day of the same working. Without a return trip, a non-circular route gets a separate working for each departure.

## How Generate estimates the service

Studio runs three test drives of each trip at slightly different start times. The bus follows the lanes, waits for signals and encounters local traffic. Studio averages the driving time between stops and allows for the longest boarding and alighting time it saw at each call. If you set a [passenger count for the line](../routes/#edit-a-stop), Studio uses it. Otherwise it estimates demand from the stop’s boarding range.

- In **Easy**, the setup shows the selected line, AI group, interval policy and shift allowance. Open **More options** or switch to **Advanced** to adjust **Traffic %**, **Passengers %** and **Shift ± (s)**. The default is 100% traffic, 100% passenger demand and ±120 seconds. Higher traffic or passenger values let you test a busier service.
- Click **Show timing details** to review **modelled** and **saved** times for each trip. Studio keeps your original profiles. It reuses an identical profile or adds a planned one when you apply the proposal. A warning that even clear roads need more time means the saved trip was too tight between those stops.
- If the bus cannot complete a test drive, [test the trip](../service-simulation/) and check the lanes and signals near the named stop. If **Load lanes** appears, load the network before generating.
- To build departures from the existing profiles, choose **Use saved times** or **Update with saved times**. Use this for older track-based trips. Turn off automatic depot runs or select **Individual trips** and open **More options** to see these controls. They skip the test drives and automatic time shifts. Enter your own allowances for changing stands and loading passengers.

At **100%**, Studio uses the [traffic and passenger curves](../service-simulation/#edit-traffic-and-passenger-density) for the preview date and the **First departure** time. The [Chrono date](../chrono/) takes precedence when active. Check the percentages in the timing details. For example, 150% on the passenger curve and a **Passengers %** adjustment of 80% gives 120% of the usual boarding count.

The running profile comes from a sample near the first departure. If an early start misses rush hour, [simulate the day](../service-simulation/#test-a-whole-day) and compare the busy periods before applying the same profile to every departure. The operating days you select for a working determine when it runs. Change the preview date separately to test a different day.

## Read the preview

In Easy mode, **Service** groups the trips, departure times and calendar. Choose **Daily**, **Weekdays**, **Weekend** or **Custom…** for individual operating days. Use **Layover & depot** to choose where the bus waits and starts work. Advanced mode keeps vehicle settings and turnaround times visible.

Generating opens a separate preview. Check the departure range and remaining clashes first. **Show timing details** expands trip estimates, waits and any individual shifts. **Discard & edit settings** takes you back to the form with your choices intact. Applying the selected preview adds it to pending changes.

## Choose where the bus waits

Open **Services → Timetable editor → Profiles**, select the outward trip and profile, then choose **Generate**. For a paired route, check the names beside **Start** and **Return**.

- **Start** is the first stop on the outward trip. **Return** is where the bus turns back.
- **Generate** calculates the minimum for **Auto** or zero. With saved times, **Auto** uses the original five minutes per end. If you previously entered custom waits under **More options**, choose **Use minimum waits** to reset both terminal waits, depot preparation and finish to zero. **Generate** then calculates the time needed to unload, drive between stands and board passengers. Zero asks Studio to work out the minimum. Enter a longer wait in minutes if required.
- **Longer wait at** gives spare time to one end. Choose **Return** for a roadside start and a bus station at the other end. Studio can move some spare time to reduce stand clashes.
- Keep **Maintain departure frequency** on for a regular interval. Switch it off to let Studio space departures further apart when this saves a bus. Check the new interval and last departure.

## Read the conflict preview

**Potential overlaps** compares the proposal with the other workings on the same service days. Studio checks calls and waits at the same stop and at nearby stops up to 18 metres apart on the same lane. For the proposed working, Studio separates time at each stand from the drive between them. For other services changing stands, it treats both as potentially busy throughout the gap. Check those warnings against the actual movement.

Studio tries shifting the whole service and moving spare time between terminals. Both the outward and return departures stay within the **Shift ± (s)** allowance. Set it to `0` to keep the requested start and the planned split of spare time. Fitting preserves the driving times, minimum waits and chosen interval. Other services keep their departures.

When a regular pattern still clashes, **Try flexible departures** appears if a small change to individual trips improves the result. Compare the new intervals and the remaining warnings. An individual change is limited to one minute or a quarter of the requested interval, whichever is shorter. Both directions stay within the overall shift allowance. The bus still has time to drive and turn round. **Show regular departures** switches back. Applying uses the preview on screen.

Compare the **before** and **remaining** counts. Check the proposed first and last departures, each end’s wait and the first depot runs. If clashes remain, use the time, stop ID, line and working number in the warning to check the other bus in **Workings**. Try another stand, a different first departure or a wider shift allowance, then generate again. [Test the whole working](../service-simulation/) before saving.

## Automatic depot runs

1. In **Generate**, turn on **Automatic depot runs** and select **Home depot**. Studio looks for depot, garage, bus yard or Betriebshof in stop names.
2. Choose **Use minimum waits** for the calculated allowances. To allow extra time, enter **Preparation (min)** between reaching the first stop and entering service, or **Finish (min)** between the last passenger arrival and leaving for the depot.
3. Choose **Generate** or **Generate update**. Studio looks for matching empty trips between the depot and the passenger terminals. It proposes missing trips and their paths together with the timetable. Check the first bus’s depot times and any **New depot trip** entries.

Each bus gets one run out and one back. When there is only one depot stop, Studio uses it both ways. If several stops share a depot name, give them distinct departure and arrival labels. If Studio cannot tell them apart or you want specific roads, [draw the empty runs](../routes/#create-an-empty-depot-trip), choose **Individual trips** and select **From depot** and **Back to depot**.

The selected outward profile number also sets the starting profile for return and depot trips. Studio uses the last available profile on shorter lists. If the first depot run would have to start before midnight, use a time such as `24:05` for a first passenger departure five minutes into the following day.

## Update existing workings

Choose **Generate update** to retime existing buses or add depot runs. Studio must match each proposed working to one complete existing working with the same service days, journey order, profiles and number of passenger journeys. The first passenger departure must be within ten minutes. Studio recognises a planned profile with the same base name and stop rules. If you choose a home depot, Studio can replace existing empty runs marked `Not in Service`. For individual depot trips, match the ones already assigned.

If a match is ambiguous or a driver duty uses the working, Studio stops. Check **Workings** and **Duties** before trying again. **Update workings** keeps the working numbers, AI groups and vehicle choices. **Generate additional** keeps all existing departures and proposes extra buses. Using it on the same pattern can duplicate a service.

## Example service

To run the Bowdenham 400 from Park & Ride (APR) to Apsley Bus Station (ABS), create both passenger trips first. You can let Studio create the empty runs from Bramley.

| Setting | Example |
| --- | --- |
| Outward and return | Select `400 APR-ABS` and pair it with `400 ABS-APR` |
| Line file | `400` |
| First, last and interval | 06:00 to 23:00, every 15 minutes |
| Calendar | **Daily** for a new daily service, or match the existing workings for an update |
| Longer wait at | **Return** for Apsley Bus Station, with **Maintain departure frequency** on |
| Automatic depot runs | **Home depot → Bramley Bus Depot** |
| Terminal and depot waits | Leave the terminal waits on **Auto** and depot waits at zero |
| Shift allowance | Leave the default **±120 s** for the first preview |

Choose **Generate** for a new 400 or **Generate update** for matching existing workings. Choose **Show timing details**. Find the wait after `400 APR-ABS` in the preview. That is the layover at Apsley. The wait after `400 ABS-APR` is at Park & Ride. Check that the longer break is at Apsley and look for remaining clashes with the 402 at Park & Ride. The stand, paths and current timetable affect the result.

Choose **Add workings** or **Update workings** when satisfied. Check the runs under **Workings** and use **Save all** to write the map.

## Workings

A working is the sequence of trips performed by one vehicle. Studio stores individual vehicle choices in the line's `.ocu` file. To restrict the vehicle type in neoOMSI, choose the same type for every working on that line. Mixed assignments remain a planning aid. In **Workings** choose a line, then a working. The coloured timeline shows trips in departure order with gaps between runs. Red marks overlaps. Click a bar or a departure in the table to edit its start, trip or profile.

- To add a depot run manually, select its trip and profile in **Profiles**, return to **Workings**, enter **New time** and click **+ Trip**.
- **Copy** takes the selected departure. Set **New time** and choose **Paste** in the target working. Leaving the time blank copies the original time.
- Use **± Min** with **Shift trip** or **Shift all** to move one departure or every departure of the selected working.
- Use **Player can drive** to control availability for the selected line. A working's AI group must exist in the map's AI list.
- To delete a trip from **Profiles**, first remove its departures or assign them to another trip. Check other profiles before removing one because the timetable references profiles by index.

To see why two trips overlap, [preview a timetable fix](../routes/#fix-overlapping-trips). Studio shows how changing one departure affects later journeys on the same working. You can review the whole sequence before applying it.

## Duties

A duty contains the tasks assigned to one driver. Select the line in **Workings**, then choose **Duties**.

- Set **Max drive (min)** and **Break (min)**, then choose **Add duties for line**. The planner splits the work between trips when the next trip would exceed the time window. A long enough gap can accommodate a break. Otherwise a new duty starts at relief.
- Name a duty, enter the driver or staff ID and check its calendar. Use **+ Other work** for a break, sign-on, handover or depot task. Edit its description, location, start and end.
- For a custom duty, choose **+ Duty**. In **Workings**, select trips using **Range start** and **Range end**, or choose **Whole working**. Return to **Duties** and use **+ Selected trips**. Repeat this for sections of other workings.
- Driver duties are planning records saved in `TTData/neoSTUDIO-duties.json`. The line and vehicle workings are native OMSI timetable data. Review relief locations, travel time and any local scheduling rules before using a duty.

## Reports and CSV

Open **Services → Timetable editor → Reports & CSV**. Pick a line in the selector. Reports use the timetable as it stands, including pending edits. To print a report, save it under a new name, open the HTML file in a browser and choose **Print** or **Save as PDF**.

| Choose | Use it to check |
| --- | --- |
| **Timetable** | Check stop times and pass points for each working on the selected line. A time of `24:15` means 00:15 the following morning. |
| **Workings & mileage** | Follow each bus from its first departure to its last arrival. Gaps show time between trips. Red outlines mark overlaps. Distance counts each listed trip once, including scheduled depot runs. |
| **Stand occupancy** | Compare other services using the selected line’s stop IDs. Pass points are excluded. Instant calls occupy a one-second window. A platform change can flag both stands, so check how the bus moves between them. |
| **Driver duties** | Print the duties across all lines, including assigned journeys, breaks and other work. |

Use **Check destinations & announcements…** and choose a saved [HOF file](../hof/). Studio compares all timetable trips with the depot and checks the folder named by **Global 0** under `Vehicles/Announcements`. It looks for files named like `Stop.wav` and `Stop_#terminus.wav` for the final stop. A missing file warning can reflect a different naming convention on your bus. Save any pending HOF edits before repeating the check.

### Edit departures in a spreadsheet

1. Choose **Export CSV** for the line. Keep the original file as a reference. Each row represents one departure. Import times and identifiers as text so your spreadsheet preserves leading zeros and times after midnight.
2. Edit the `departure` column using `HH:MM:SS`. Keep the header, line name, working number and numeric `days` mask. The `working_id` and `sequence` columns start at 1. Profiles start at 0. To add a working, use the next available working ID and start its sequence at 1.
3. **Keep every departure for each working you include.** Import replaces that working’s full sequence. Leaving an entire working out keeps it unchanged. Use existing trips, profiles, vehicle groups and vehicles. Keep the calendar and vehicle details consistent within a working.
4. Save a comma-separated UTF-8 file. In **Reports & CSV**, choose the same line and select **Preview CSV import**. Check additions, removals, changed times and possible overlaps. Correct any missing sequence numbers or unknown trips in the spreadsheet and preview again.
5. Choose **Cancel import** to leave the timetable alone or **Apply to pending changes** to stage the import. Recheck driver duties and run **Optimise** before **Save all**. If the timetable changed while you reviewed the file, preview it again.

## Optimise

In **Services → Timetable editor → Optimise**, set the minimum layover and choose **Run checks**. Filter by severity and category, or search for a trip, working, stop or time. Select **Open** to inspect a finding.

| Severity | What it means |
| --- | --- |
| **Error** | Check for missing trips or invalid times first. |
| **Warning** | A **route overlap** means one bus is due out before it finishes the previous trip, including a depot run. A **stand conflict** means another bus calls during a layover. Check whether both buses fit. |
| **Info** | A **stop overlap** means two buses call at once. If the stop can handle both, you can leave the times alone. |

For example, choose **Warning → Route overlaps** and search for `B6 20:28` to check a late evening trip. Choose **Info → Stop overlaps** to see simultaneous calls separately.

Where Studio suggests a time, **Apply** moves one departure. To review a batch, choose **Apply all**. The preview covers eligible suggestions on **every page matching your filters**. Check the largest delay, any later trips that would move as a result and any skipped workings. Workings linked to driver duties need manual review.

Choose **Cancel** to leave the timetable alone or **Back up & apply** to stage the changes. Studio first backs up and verifies the affected `.ttl` files, including pending timetable edits, under `%APPDATA%\neoSTUDIO\backups`. If verification fails, no departures change. **Undo** reverses the batch. Run the checks again before **Save all**.

The peak figure estimates the minimum concurrent vehicle requirement from trip times, service days and layovers. Travel between terminals, depot capacity, actual congestion and overnight interactions with adjacent service days can increase the number of vehicles required.
