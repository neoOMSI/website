---
title: "Test a bus service"
description: "Adjust map demand, check a bus through a tight turn, test a stop or compare the whole network across a day."
---

## Watch a trip

Open **Services → Timetable editor**. Choose a trip and running profile, then **Test trip**. For a route you are still drawing, use **Test** in the [route editor](../routes/). Choose **Return to route** to continue drawing.

1. Start at zero traffic density to check the path. Select **Follow bus** to keep the camera behind it. Use **Play**, **Pause**, **+1 s** and the speed button to inspect a turn.
2. Watch the next stop and the delay after each arrival. The preview models acceleration, braking, signals, dwell and pulling away. Check tight turns, narrow lanes and gaps in the highlighted path. Confirm clearance with the actual vehicle in the game.
3. Select **Choose installed bus…** and pick a `.bus` file to see its clean, dry exterior. Studio does not run vehicle scripts, so destination displays may be blank. Choose **Use lightweight bus** to return to the simple model.
4. Increase **Base density** to add cars. The test area moves with the bus until you click the ground to pin it. Switch on **Show congestion** to see lanes with stationary traffic. Changing density, radius or **Use map demand** restarts the preview.
5. Enable **Simulate passengers** to see people board and alight. Boarding can extend the stop time. The lightweight bus shows doors opening and closing. If you enable passengers while driving, the next stop is the first pickup.

To include boarding at the first stop, enable **Simulate passengers** and choose **Reset**. The trip preview uses the stop’s boarding range or the [count for that line](../routes/#edit-a-stop). It allows up to 24 people waiting at a stop and 60 on board. Everyone gets off at the terminus.

With **Use map demand** on, the clock beside the percentages shows which time Studio samples. A working uses its departure time. A standalone test without a departure uses the preview clock. A 25% base density and 150% traffic at rush hour give a 37.5% traffic target. The car count also depends on which lanes have room. Turn the switch off to compare trips at a fixed base density with unscaled stop demand.

## Spread traffic across the map

Leave **Whole map** off to test a particular stop, junction or stretch of road. Set **Radius** and click the ground to centre traffic. For a moving test, restart with the bus as the centre.

Switch on **Whole map** to use eligible roads throughout the map. **Vehicle limit** replaces the radius. This is one budget for the entire map. With a limit of 400, 25% base density and normal demand, Studio aims for 100 cars across the map. A low limit on a large map can leave few cars near you. Higher limits can slow the preview.

## Check a tight turn

In the trip preview, open **Swept path** and choose **12 m rigid** or **18 m bendy**. Studio traces a 2.55 m wide test vehicle along the route. Switching to an installed bus changes the visible model. The test dimensions stay the same.

- Green lines show the front body’s corners. Purple lines show where the trailer swings.
- Red marks show broken links or estimated overruns of more than 10 cm beyond the lane. Check lane widths before moving a kerb.
- Amber marks indicate crossing movements that can get green together or whose priorities need checking. Select a finding to pause and inspect it.

Look for **Scenery** findings where a visible mesh intersects the template. The check covers loaded tiles when you start the test or choose a template. It uses a height of 4.4 m and ignores the lowest 20 cm. It can flag foliage and other non-solid surfaces. Inspect kerbs, moving parts and unloaded sections separately. Choose **Off** to hide the guides.

## Watch the signals

Signals run automatically, even at zero traffic density. As the bus approaches a controlled path, **Next signal** gives the distance and current colour. Use **Pause** and **+1 s** to compare the lamps on the junction with the bus and crossing traffic. They use the same controller, including any separate filter arrows.

**Requested** means an approaching vehicle has triggered a detector. **Held** means the controller is waiting at a programmed stop. Check the approach distance and any detector stops or jumps in [Smart traffic lights](../simulation/) if a junction never releases. Each controller starts at the selected departure time within its cycle and keeps running through layovers when you continue a working.

Distances are measured from the front of the preview bus along its selected path. For a gate with a [barrier approach distance](../objects/#set-the-barrier-detection-distance), the panel shows the distance to the start of the controlled lane. The readout appears at 150 m, or earlier if the configured range is longer. It changes to **in range** when the bus reaches the threshold.

If a gate is missing from the preview, check that its controller and channel match a lane on the trip. A nearby gate on a different approach won’t trigger the indicator. Studio shows the detection point without animating the gate. In a compatible neoOMSI build, check that the barrier actually opens in time for a bus approaching at normal speed.

## Use the map’s vehicles

Under **Area traffic**, turn on **Use map AI vehicles** to preview nearby traffic using installed models from the map’s ordinary car group in `ailists.cfg`. You can switch this on or off during a test. The group name and number of loaded models appear below the switch.

Studio uses the group’s vehicle weights and includes pending AI list edits. To keep the preview responsive it loads up to 16 suitable car models and shows up to 64 nearby cars in detail. Distant traffic uses lightweight cars. If no suitable model loads, check the group’s vehicle paths in the map’s AI list. This option changes how ordinary traffic looks. It does not run other scheduled bus services or vehicle scripts.

Background cars follow the map’s normal car group, access restrictions, lane priorities and speed limits. A scheduled bus can use a bus-only station even when cars cannot enter.

## Read the preview

- **Next** shows when the next stop is due. **Delay** measures the difference at the last stop you reached.
- If the bus stops, check for open doors, a signal, traffic or a wait to pull out. If the bus gets caught in a circular queue for seven seconds, Studio moves one blocking car to a free spawn point or removes it. Normal queues and red lights can last longer.
- A **temporary detour** warning means Studio found an alternative around a missing lane for this preview only. The highlighted line follows the simulated bus’s path, including the detour. Even if the bus reaches its terminus, [repair the saved route](../routes/#repair-a-route-after-editing-a-junction) and test again.
- If a join is more than 0.5 m apart, Studio shows the largest gap, the next stop and both path IDs. Inspect that join in the [route editor](../routes/#repair-a-route-after-editing-a-junction). A narrow lane or tight turn warning is a reason to check clearance with the intended vehicle.
- At a [reversing bay](../ai-paths/#mark-a-bay-for-reversing), the trip preview measures the gap from the far end of the bay to the start of the exit lane. A valid return to the entrance can look like a gap. Check the exit in the route editor and watch the bus back out in neoOMSI before changing the join.

## Run a working

**Test trip** looks for a working containing the exact trip and profile. The highlighted departure is the one under test. A working can include other line numbers, so check that row before judging the route by the first departure listed. If there is no match, Studio tests the trip on its own.

Choose a departure under **Services → Vehicle workings** and use **Test trip**. In the simulation, select a departure in the working list and turn on **Continue through working**. The preview waits for the next scheduled departure and carries late running into the next trip. Include any required depot or positioning trips in the timetable.

## Simulate a stop

Open **Services → Bus stops**, select a [stop cube](../routes/#edit-a-stop) and choose **Simulate stop…**. You can test unsaved stops and trips. The preview uses a lightweight bus for the approach, boarding and departure. The settings only affect this preview.

1. Leave **Random buses** selected to try a stop before it has a service. To check a particular approach, choose **Real trip** and pick a trip that calls here. Studio uses the trip’s local lanes. A fallback warning means the preview uses a nearby lane or a straight approach based on the cube’s heading. Check the route and cube direction before relying on the bus position.
2. Set **Minimum bus interval**, **Spaces per bus** and **Alighting per bus**. Studio extends the interval if the previous bus needs longer to clear the stop. **Passenger cap** limits the total number waiting, boarding and alighting to between 0 and 48. **Use stop demand** starts on. Studio uses the passenger profile for the day and time. The [line’s boarding maximum](../routes/#edit-a-stop) still applies when demand is high. Switch it off to test a crowd up to the cap. Try fewer spaces than people waiting to see where the queue forms for the next bus.
3. If seats are available, enable **Use shelter seats**. Choose **Shelter view** to check their position up close. For a clear view, try a passenger cap of 5 with 3 alighting. Studio reads `[passpos]` positions from the shelter’s `[passengercabin]` file. It also recognises standing markers. If no suitable positions are available, passengers stand near the stop.
4. Choose **Start**, then **Focus** to centre the view. Adjust the speed or use **Pause** and **+1 s** to inspect the doors and passenger movements. **Reset** or a change to the passenger or service settings returns the test to the start. Choose **Back to stop** to adjust the platform. Studio hides editor helpers during the test and restores them when you leave.

To inspect the seats and standing spaces before starting the test, see [passenger groups and waiting positions](../passengers/). To follow the bus beyond the stop, [test the full trip](#watch-a-trip).

## Try an area

Open **Services → Simulation** and choose **Traffic only**. Click a point on the ground for the centre of the test and set a radius. The cars follow connected paths and react to nearby vehicles and signal phases. Use the [junction simulator](../simulation/) to test individual heads and detector logic.

Use [Settings](../settings/) to compare lighting and weather. To try the same map in the game, including pending edits, use [Map → Launch in neoOMSI…](../settings/#test-the-current-map-in-neoomsi).

## Edit traffic and passenger density

Open **Map → Traffic & passenger density…**. For a first check, choose **Passengers** and move the preview slider between midnight, midday and the evening peak. The blue line marks the hour. A level of 100% means normal demand, 50% halves it and 150% adds half again. Between points, the level changes gradually.

1. Choose **Road traffic**, **Passengers**, **Pedestrians** or a vehicle group such as **NormalCars**. For passengers or pedestrians, pick **Daily**, **Weekdays**, **Saturday** or **Sunday**.
2. For a vehicle group, choose the day to edit. **Weekend** changes Saturday and Sunday together. **Mon–Sat** and **Every day** also replace every day in the selection. The graph starts with the first selected day. Check the source and percentage above it for each day.
3. Drag a dot, or click in empty space to add a point. For precise values, select a point with the arrows or choose **+ New**, enter the time and **Level %**, then choose **Set point**. Use **Delete** to remove a point. The presets replace the current curve.
4. To reuse a curve, choose **Copy curve**, select another day or group and choose **Paste**. The factor stays with the group. **Inherit** clears the selected day's override and restores its fallback.
5. Use **Undo edit** to step back or **Reset all** to start over. **Apply** stages the whole edit. You can undo it in Studio or test the pending result before choosing **Save all**.

**Factor ×** multiplies the group's curve every day. Enter the factor and choose **Set**. At 80% on the graph, a factor of `1.5` gives 120%. **Lane default** controls roads without an explicit rule for that group. Set it to `0` to allow the group only where a lane requests it, or choose the displayed earlier group to follow its lane defaults. The first group's `1` means medium. When a day has no curve, Studio looks for the earlier group's curve and then the road profile. A lane restriction still applies even with high demand.

To reduce Sunday boarding without emptying a busy shopping street, leave **Passengers → Daily** at its usual level. Open **Passengers → Sunday** and lower the afternoon points. **Pedestrians** still use their own profile or the shared daily curve.

| Profile | If you choose Inherit |
| --- | --- |
| Passengers on a weekday, Saturday or Sunday | Uses **Passengers → Daily**. |
| Pedestrians on a weekday, Saturday or Sunday | Uses **Pedestrians → Daily**, then **Passengers → Daily** if there is no separate pedestrian curve. |
| Pedestrians → Daily | Uses **Passengers → Daily**. |

The daily road and passenger curves live in `global.cfg`. Separate pedestrian and day profiles go into `global.neo.cfg` for compatible neoOMSI builds. Vehicle group defaults and time profiles live in `unsched_vehgroups.txt` and `unsched_trafficdens.txt`. On an older map without a vehicle group list, editing a group for the first time creates that list and includes the existing random traffic groups.

The graph slider only changes its readout. Set the preview date and clock in [Settings → Time & weather](../settings/#compare-light-at-different-times) before starting a test. An active [Chrono date](../chrono/) takes precedence. Return to the base map before applying a density edit.

## Test a whole day

Open **Services → Network simulation…** to find delays that appear when several buses share a station. The test uses the date in **Time & weather** or the active [Chrono date](../chrono/), including the map's public holidays, school calendar and overnight trips. Runs with line `NIS` or destination `Not in Service` occupy space without picking up passengers. The test excludes trains.

To investigate one station, select a stop on the left or on the map. Set a radius of 10–500 metres to include nearby stands. All bus workings still run together, so a delay elsewhere on the route can affect your station. **Whole map** removes the report filter.

1. Start with **Traffic** and **Passengers** at 100% and set **Bus capacity**. These values affect only the test.
2. Choose **Simulate day**. Studio runs from midnight to midnight and reports the results without waiting in real time. A late bus can start its next trip late. People left behind wait for another bus on the same line.
3. Compare the peaks (07:00–09:00 and 16:00–18:00), midday (11:00–14:00) and night (22:00–06:00). The day total includes the hours outside these periods. A call counts as on time when the bus is at most 60 seconds late. Studio measures departure delay at intermediate stops and arrival delay at the terminus. Pass points do not count as calls.
4. Choose **Export CSV** for a breakdown by period, line, stop and signal junction. Save a baseline, adjust one setting, run again and compare. This file contains results. For an editable timetable, use [Reports & CSV](../timetable/#reports-and-csv).

**Stand waits** measure how long buses had to wait for space. The simulation treats stops less than 14 m apart along the same lane as a shared stand. **People left at busiest call** counts the largest passenger queue immediately after boarding. The midnight figure counts anyone still waiting when the test ends.

### Find affected routes and stops

If Studio cannot follow the lanes between two stops, it uses the scheduled time for that section and skips its traffic and signal delays. The rest of the trip still runs. A departure counts once even when several sections need scheduled times. For example, 59 affected departures on a circular service could all share one broken stop pair.

Under **Day report**, choose **Affected routes and stops**. Search by line, trip, stop name or stop ID. Each line shows the affected and total departures. Each trip lists the stop pairs, number of runs and reason. Click either stop to find it on the map. The button appears only when the test used scheduled times for a section.

**Export CSV** includes all results even when the list is filtered. Use the `summary` and `line` rows for departure totals. Filter **type** to `estimate` for each trip and section, including both stop IDs and the reason. Adding these section counts together can count one departure more than once.

[Check and repair the saved route](../routes/#repair-a-route-after-editing-a-junction), then simulate the day again. Check skipped trips separately. Studio leaves these out of the results.

The day test estimates road congestion from local lane speeds and car demand. Signals use their programmed cycle. **Blocked** means a bus found no green during a full cycle and could go no further. If a detector-controlled junction appears blocked, [watch the signals](#watch-the-signals) in a single trip before changing the map.
