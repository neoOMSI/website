---
title: "Create a route from bus stops"
description: "Create a route, retrace a junction or replace a stop on selected trips while keeping their timetable."
---

For a first test, choose two stops on the same side of the road. Use the stop cubes that define where the bus calls. A flag, timetable case or shelter is scenery.

## Plot the outward trip

1. Open **Services → Route editor**. Let the road network load. You can use newly placed stops, lanes and roads before **Save all**.
2. Enter a line number such as `402`. Leave **Trip name** blank for an automatic name based on the line and destination, or enter a unique name such as `402 outbound`. Leave the destination blank to use the last stop. Set **Dwell** in seconds.
3. Click the first blue stop marker, then the next. Studio follows the connected vehicle lanes between them. You can also type a name or ID into the left list. **Go** moves the camera without adding a call.
4. Keep clicking stops in driving order. Check the highlighted line, distance and elapsed time. Use the arrows to reorder a call or **×** to remove one.
5. Choose **Test** to [watch the bus](../service-simulation/), or **Create trip & estimate times** to open the [timetable editor](../timetable/). Creating the trip stages the change. You can now generate a service before saving the map.

The first estimate allows for acceleration, braking, bend speeds, local speed limits and junction delays. Time between stops appears under each call. The total includes dwell at intermediate stops.

## Use a stop before saving

Place a new cube or paste a copy beside a connected lane. Give it a distinct name or platform, then open **Services → Bus stops** or **Services → Route editor**. Let the network finish loading. The lists and map markers follow pending placements, moves and renames. **Undo** and **Redo** update them too.

A deleted cube disappears from the available stops. If a trip still calls at a removed pending stop, restore the cube or edit the trip. After moving a stop across a road, check its approach lane and test both directions. **Save all** assigns permanent IDs to new stops and updates their pending trip references.

## Create an empty depot trip

For a regular run from the depot to the first stop and back after service, choose a [home depot in Generate](../timetable/#automatic-depot-runs). Draw the trip yourself if you want to choose a particular lane or depot exit.

1. Enter `NIS` under **Line or NIS**. Give the trip a recognisable name such as `NIS BD-APR`.
2. Select the departing stop at Bramley Bus Depot and the first passenger stop at Park & Ride. Add **Via** points if required, then choose **Create trip & estimate times**.
3. Draw the return separately from the last passenger stop to the depot’s arrival stop. In **Timetable editor → Generate**, enable **Automatic depot runs**, choose **Individual trips** and select both journeys.

Studio saves a blank passenger line and the destination `Not in Service`. The timetable still has the trip, running time and path. [HOF sync](../hof/#depot-trips-and-not-in-service) leaves it off the passenger route list.

## Guide a route through a junction

Switch to **Advanced** to see the stop ID and, where available, its road ID and path number under each call. This helps distinguish two nearby stands with the same name.

Choose **Via** after a stop and click the lane the bus should use. The next click selects a stop again. **Trace** lets you click several lanes in order. Choose **Stops** to finish at a stop.

In **Via** and **Trace**, the thin blue arrows show nearby vehicle lanes. Follow the wider line in your route colour (orange by default) to see the planned turn. Pink highlights a lane you picked. At a fork, choose **Stops** to clear the blue choices. If lane arrows remain visible, choose **Tools → AI paths · Hide**. Use **Test** to watch the bus through the junction.

## Repair a route after editing a junction

After changing a junction, run [Network simulation](../service-simulation/#find-affected-routes-and-stops) to find scheduled departures that use a disconnected section. Note the trip and the two stops in the order shown.

1. In **Services → Timetable editor**, select the trip and choose **Edit route**. Use **Refresh** if the roads changed while the editor was open.
2. Check **Restore missing paths** for proposed short connections. Each suggestion names the stops and path. If several paths fit, choose a **Via** button by path number and signal. This lets you select a lane even when two arrows overlap on screen.
3. To change a turn yourself, add a **Via** on the intended lane. Use **↑** and **↓** to put it between the two stops. To rebuild the whole trip, tick **Recalculate all paths**. If there is no connected route, check the lane direction and joins in the [junction editor](../traffic-lights/).
4. Review the highlighted route, choose **Test**, then **Return to route**. Choose **Update trip & restore paths** to stage the proposed repairs, or **Update trip** for a normal edit.
5. Run **Network simulation** again before **Save all**. Every trip using that pair of stops in that direction shares the repair. Check the opposite direction separately.

Keeping the same stop cubes in the same order preserves recorded times and stopping rules. Times calculated between timing points can shift slightly if the distance changes.

## Make a return or variant

Choose **Edit route** on an existing trip. For a return, choose **Reverse**. Studio looks for a nearby stop of the same name and drops the old via points. Check the stands and destination. Give the new trip a unique name or clear the name to generate one.

Use **Colour** to change the line in the editor. Studio keeps the colour and unfinished route in its own data. The completed trip and station links are native timetable records.

## Add a stop to an existing trip

Select **Edit route**, add the stop and move it into place with **↑** or **↓**. Keep the existing trip name and choose **Update trip**. Studio keeps the total running time in each profile and fits new calls between the existing times. Check the stop rules and run a test drive, especially if the change extends a terminus. A new call may leave too little time for driving or boarding.

If Studio cannot distinguish repeated calls on a loop, check their order before trying again. To move calls to a new platform while keeping their times and rules, use [Replace stop](#split-a-through-stop-by-direction).

## Edit a stop

Open **Services → Bus stops**. Select a cube or search by name and ID. Check nearby scenery, similarly named stops, nearby lanes and scheduled calls. Set the boarding range, alighting weight, stopping length and side. Tick **Update timetable references** if a changed name should follow through to timetable records. Select **Apply stop edits**.

Under **Maximum boardings per line**, select or type a line, enter the maximum in **Boardings** and choose **Set maximum**. For example, setting 400 to 8 allows up to eight passengers to board each time the 400 calls. The 402 at the same stop still uses the stop’s normal range unless you give it a separate limit.

- The number varies with [demand](../service-simulation/#edit-traffic-and-passenger-density). A busy hour cannot raise it above the maximum.
- Enter **0** for an alighting-only call on that line. Choose **Use default** to remove the limit and restore the stop’s normal boarding range.
- Studio saves the limits and [passenger groups](../passengers/) in `global.neo.cfg` for compatible neoOMSI builds. The `passenger_plan_v1` entry takes priority over older data in `neostudio.services.json`. When you save changes to a legacy plan, Studio moves the passenger settings into `global.neo.cfg` and keeps the route sketch in `neostudio.services.json`.

To check where people wait and how they reach the doors, select the stop cube and choose [Simulate stop…](../service-simulation/#simulate-a-stop). You can test a new or copied stop before **Save all**.

## Split a through stop by direction

Use **Replace stop…** to move existing calls to another cube while keeping the timetable. For example, keep the original **Barton Lido** cube for **Towards Apsley**. [Copy the cube](../controls/#copy-a-street-or-stop) for **Towards Wyst** and move it beside the correct lane. Keep **Barton Lido** as the stop name on both.

1. In **Services → Bus stops**, set **Subname or platform** on each cube. Choose **Apply stop edits** for each. You can use a pending copy immediately.
2. Select the **original** cube. In the right panel, click **Replace stop…** above **Stop name**. Choose the Wyst cube on the map or under **Choose replacement** on the left. Check **From** and **To**. The nearest stops with the same name appear first. Look for **Pending** beside a new copy.
3. Tick only the trips going towards Wyst. The stops shown under each trip are the previous and next calls. For example, **Castleview → Wyst** uses the new cube. **Wyst → Castleview** stays on the original.
4. Check the green paths and the **New links** and **Reused** counts. Choose **Apply replacement**. If it stays disabled, select a replacement and at least one eligible trip, then check the named stop pair for a missing connection or a lane facing the wrong way.
5. Test both directions. Use **Undo** to reverse the batch or **Save all** to write it.

Studio moves every call at the original cube in each ticked trip. Both cubes remain on the map. Recorded timing profiles, stopping rules, departures, workings and duties stay intact. Times inferred between explicit timing points can vary with distance. Track-based and incomplete trips appear in the list but cannot be ticked.

If you are retiring a stand, check both arriving and departing trips before deleting the old cube. A trip ending at the new stand can still have a return trip starting at the old one.

## Inspect services

Open **Services → Route previews & checks**. Studio uses the current timetable, including pending edits. For temporary changes, choose the relevant [Chrono date](../chrono/) first. Use [network simulation](../service-simulation/#test-a-whole-day) to estimate delays.

1. Open **Route previews**. Search by line, trip or station.
2. Choose a trip and read the stop sequence. The list includes AI services and all stations defined on that trip. An individual running profile can skip stops.
3. Choose **Stops → Export SVG** to save the station sequence as a diagram.

## Preview a route or export the network

Under **Services → Route previews & checks → Route previews**, select a trip and choose **Overhead**. The orange line follows the trip’s road lanes. Arrows show the direction of travel. Scroll to zoom and drag to pan. The first preview reads the road network, including pending edits.

To see both directions of the Bowdenham 400, search for `400` and choose **Network map**. The map shows all matching road trips, including trips without a working. Clear the search to see the whole network. The colour key identifies each line. Where services use the same lane, Studio draws their lines side by side. Click a trip in the list to return to its individual overhead view.

- Use **Roads**, **Stops** and **Names** to change the visible layers. The network groups nearby labels to keep busy stations readable. Enable **Depot trips** on the network map to include non-passenger runs.
- Choose **Export SVG** for a scalable diagram or **Export PNG** for a 3,200-pixel-wide image. Both save the full diagram with the current filters and layers, even when zoomed in. Choose a new filename each time.
- If a trip is incomplete, check its station links in **Route editor**. The map shows the available lanes and leaves gaps where path records are missing. It excludes rail tracks. For a street plan without route lines, [create a roadmap](../roadmaps/).

**Trains** filters trips using train consists in AI groups or explicit train reversals. Search by line, group or consist. Review the scheduled line, `.zug` files, `.ttr` track entry count and available stations. Use [Rail paths](../ai-paths/) to inspect the physical route.

## Check a timetable

Choose **Services → Route previews & checks → Checks**. A **vehicle working** lists the journeys one bus makes in order. An **overlap** means the same bus is due to leave before it finishes the previous journey. **Export report** saves the findings as a text file.

For example, on Bowdenham’s B6, working 5501 leaves Birch Estate at 06:00 and reaches Barton Lido at 06:24:58. Its return is due to leave at 06:23. The bus would need to leave 1 minute 58 seconds before it arrives.

### Fix overlapping trips

1. Choose **Fix automatically** to preview the changes. For the B6 example, Studio proposes moving the return to 06:24:58. It keeps the journey time and adds no extra time to turn round.
2. Click a working to compare **Current**, **Proposed** and **Delay**. A gap between journeys can absorb the delay. **Earlier trip moved** means the previous change also pushes this departure back. Check the last trip and the largest delay before continuing. A time of 25:15 means 01:15 the next day.
3. Tick the workings to **Include**. The preview starts with no workings ticked. Clicking a working shows its times without changing the ticks. Use **Clear** to start with none selected or **All** to include every eligible working.
4. Choose **Cancel** to leave the timetable unchanged or **Apply selected** to stage the ticked workings together. **Undo** reverses the batch in one step. Check [turnaround times and overlaps](../timetable/#optimise) before **Save all**.

If **Fix automatically** is unavailable, review the findings manually. Check missing trips, stops and timing profiles first. Studio leaves workings with unreliable times or assigned [driver duties](../timetable/#duties) for manual review.

For bus destinations, use the [HOF editor](../hof/) and [Custom displays](../displays/).

To check how many people can sit or stand at a stop, open **Services → Bus stops** and enable [Show waiting positions](../passengers/#check-a-stop).
