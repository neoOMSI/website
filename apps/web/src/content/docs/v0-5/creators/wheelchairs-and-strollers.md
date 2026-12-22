---
title: "Wheelchairs and strollers"
description: "Set up passenger paths, bays, ramps, request buttons and door scripts for wheelchair users and passengers with prams in neoOMSI 0.5.0 Nightly."
---

neoOMSI detects accessible boarding from your bus model, passenger cabin, paths and scripts.
Start with the door you expect each passenger to use and follow the route from the kerb to the bay.

| Passenger | What the bus needs |
| --- | --- |
| Wheelchair user | A recognised working ramp, a door at the ramp and a reachable wheelchair position. On an articulated bus, the ramp and bay must both be ahead of the first joint. |
| Passenger with a pram or pushchair | A usable exit, a clear route to a bay and space for the adult beside the pram. A ramp is optional. Rear sections of articulated buses can have their own bays. |

Request buttons are optional. They let passengers signal the driver or use a released door. Your scripts still control the doors and ramp.

## Connect the door to the aisle

Check the files selected by `[passengercabin]` and `[paths]` in each `.bus` variant.
Two variants can share a body and have different passenger layouts.

1. Put a `[pathpnt]` just inside each usable doorway at floor height. Link it to the aisle with `[pathlink]` and check the direction of any `[pathlink_oneway]` links.
2. Point the cabin's `[entry]` and `[exit]` entries at the correct path point numbers. **Give the pram door an exit**, even on a single-door bus where everyone boards and leaves at the front. The pram search starts from exits.
3. Put an aisle point alongside the bay, less than 0.30 m from the centre line and less than 0.30 m above or below the bay floor. Check the turn past the cab, wheel arches and poles.
4. If passengers pass a ticket machine, check that `[ticket_sale]` and `[stamper]` refer to the right path points. A misplaced ticket desk can steer a wheelchair user towards the cab.

Use vehicle-local coordinates in metres. Positive X points right, positive Y forwards and positive Z upwards. For a left-side door use negative X.

## Lay out the bays

Add a standing position in the open space beside the wall. A wheelchair symbol painted on the floor has no effect on detection. For example, this `[passpos]` in the passenger cabin file places a standing passenger 0.75 m left of centre, 1.20 m forward of the origin, on a floor 0.35 m high.

```text
[passpos]
-0.75
1.20
0.35
0
180
```

The fourth value is seat height. Set it to `0` for standing. The last value is the direction in degrees. Replace the coordinates with measurements from your bus.

On a front-entrance bus with a ticket desk, the game can look for a standing position **1.5 to 5 m behind the ramp** and **0.55 to 0.95 m off the centre line** when it cannot identify a backrest. If the wheelchair ends up in the cab, check the standing positions in that area and the path point at the desk.

| What to check | What the game looks for |
| --- | --- |
| Wheelchair space | Allow about **0.66 × 1.10 m** for the parked chair. This is the footprint used to check overlap with prams. |
| Pram position | The search favours standing points 0.40 m to just under 1 m from the centre line, less than 3.5 m along the bus from the exit and within 0.30 m of its floor height. |
| Pram and adult | Leave **0.60 × 0.95 m** for the pram and **0.45 × 0.45 m** beside it on the aisle side for the adult. Both ends of the pram need backing from a wall or seat back. A moving door or a single pole is insufficient. |
| Way in | Keep 0.60 m clear at wheel height (0.05 to 0.30 m above the floor) and 0.53 m clear above that up to 1.10 m. Allow extra space through turns. |

The pram check uses visible, fixed mesh geometry. A rail, seat base or partition can block a route even when the path points connect. Check the model with the same seats and interior options that players will use.

### Two spaces and articulated buses

Test both spaces occupied together. The game can find a second space along the same wall, across the aisle or beside the door. It checks room for the adult and a way past the first passenger. A wheelchair user has priority if the spaces overlap.

On articulated buses, connect the path networks across the joint. Check `[linkToPrevVeh]` in the leading section and `[linkToNextVeh]` in the following section. Keep the edge of a parked pram at least 0.60 m from the joint and provide an exit in the same section as the bay.

## Make the ramp detectable

### Folding ramps

Use a separate blade mesh with one `[newanim]` rotation (`anim_rot`) and no `[animparent]`. Put the pivot at the hinge. Drive the animation from the actual ramp position so the game can tell when it has finished moving.

| Animation input | Recognised variable names |
| --- | --- |
| Travel from 0 to 1 | `ramp_pos`, `pandus_pos`, `WheelchairRamp_pos` |
| Angle-based travel | `WheelchairRamp_rot`, `pandus_1_mov`, `pandus_2_mov`, `door_rampe_1_anim`, `RRampe_pos`, `door_handrampe_height`, `C2_Rollstuhlklappe_rot` |

For example, with `ramp_pos` use `0` when stowed and `1` when down. Set the rotation factor so that `1` puts the outer edge on the pavement. The usual detection thresholds are 0.8 travel or 170° of rotation. With a rotation factor of 1 or −1, `WheelchairRamp_pos` is treated as an angle. Some scripts also supply an end position or a deployed state, which must agree with the animation.

Check the blade in its open position.

- The width along the bus must be at least **0.70 m**. The blade must extend at least **0.40 m** sideways from its hinge and reach at least **1.30 m** from the vehicle centre line.
- Place the matching entry or exit on the same side and less than **2.5 m** along the bus from the ramp centre. The detector picks the nearest matching door of each type.
- The tip must be within **0.24 m** of walkable ground. After the game aligns it to the pavement, the height difference cannot exceed **0.50 m** or 80% of the horizontal run, whichever is smaller. These are simulation limits.
- The bus must stop, the door must report open and the ramp must settle for **0.3 seconds**. Test at road level and at a raised kerb, including kneeling if fitted.

### Sliding and powered ramps

For powered ramps, the game tracks the visible moving part. Match the animation names, side and deployment signals for the design you use. These are existing script conventions, so the spelling matters.

| Assembly | How neoOMSI recognises it | When it counts as deployed |
| --- | --- | --- |
| Right-side slide | `ramp_pos` translation and `ramp_rot` rotation on the same mesh | `ramp_pos` reaches 0.99 |
| Left-side slide and tilt | `ramp_ext` translation and `ramp_rot` rotation on the same mesh | Both reach 0.99 |
| Left-side two-part ramp | `Ramp_Part2` translation with `Ramp_Part1` as its animation parent | Both parts reach 0.99 |
| Left-side telescopic ramp | A parented `AutoRamp_Pos2` translation | `AutoRamp_Extended` and `AutoRamp_Depolyed` both exceed 0.5. Keep the spelling `Depolyed`. |
| Powered slide with direction state | `rampe_horz_height` translation and `rampe_angle_height` rotation | `rampe_direction` equals 2 |

:::caution[Custom ramp profiles in Nightly]
A file such as `MyBus.wheelchair.json` beside `MyBus.bus` can override automatic detection. In this build a profile can load without a moving ramp mesh attached, leaving the ramp reported as missing. If you see this, temporarily move the profile out of the vehicle folder and reload the bus to test automatic detection. Keep a backup.
:::

## Wire up doors and request buttons

### Report when passengers can cross

Write `PAX_Entry0_Open` and `PAX_Exit0_Open` from the door script. Use `1` when that passage is open and usable and `0` when closed. Number entries and exits separately from zero in cabin file order. The number is the position in that list, even if the associated path point is number 27.

If you declare an `_Open` variable, update it as the door moves. A value stuck at zero overrides the fallback check of the physical door animation.

### Outside requests

An eligible passenger can request assistance once the bus has stopped at their stop.

| State at the passenger's door | Wheelchair user | Passenger with a pram |
| --- | --- | --- |
| Closed | Requests assistance | Requests assistance |
| Open, ramp stowed | Requests the ramp | Boards without a ramp |
| Open, ramp deployed | Waits for the ramp to settle, then boards | No request |

For a dedicated outside button, put this event on the clickable mesh in the model configuration.

```text
[mouseevent]
RampRequestButtonPressed
```

Define the matching `{trigger:RampRequestButtonPressed}` in a loaded vehicle script. Both the mesh event and the trigger must exist. Use the trigger to signal the driver. Clear the indication once the request is served. Keep the usual door release and ramp interlocks.

If your button toggles on and off, keep `RampRequestPressed` and `haltewunschbehindert` positive while the request is active. When both are set, neoOMSI skips a second press that could cancel the request.

If that pair is absent, the game tries `cp_wheelchair_external`, `door_kinderwagenwunsch`, `door_kinderwagen_ext` and `door_rampenwunsch` in order. It stops at the first trigger it finds.

### Passenger-operated doors

A passenger with a pram can also press the door's own button as they approach. Have the script read `PAX_Entry<n>_Req` and open the correct door once the driver releases it. Report the resulting open state separately.

For example, suppose a bus has **two entries** and the pram door is the **first exit**. With the default `natural` passenger motion, the outside request for that exit uses the entry count plus the zero-based exit index.

| Signal | Meaning in this example |
| --- | --- |
| `PAX_Entry2_Req` | Outside request for the first exit (2 + 0) |
| `PAX_Exit0_Open` | The first exit is actually open |
| `PAX_Exit0_Req` | A passenger inside wants to get off |

The game also requests any usable boarding entry within 1 m of the exit. If there is no such entry and the script does not read the dedicated outside request, it can use the exit request for boarding too.

### Stop buttons inside the bay

Both passenger types can use the bay stop button. Common recognised triggers include `door_haltewunsch_Rolli`, `stopbell_disabled`, `Disabled_Bell`, `DisabledStopbell`, `cp_wheelchair`, `C2_CP_Stop_Rollstuhl` and `C2_CP_Stop_Kinderwagen`. Connect the trigger to the stop bell and cab indication. For a momentary button, implement its matching `_off` trigger too.

The game uses the first recognised trigger. With indicator-only triggers such as `door_kinderwagen` and `door_wheelchair`, it also tries the normal stop bell.

## Test your bus

1. In [passenger options](/docs/v0-5/player/options/#passengers), enable **Procedural passenger animation**. Test **Wheelchair Passengers** and **Stroller Passengers** separately at 100%, then together. Restore your usual settings afterwards.
2. Drive a signed service to a busy boarding stop with clear pavement. Allow new passengers to arrive. Even at 100%, the game needs eligible passengers and room at the stop.
3. Try the three door states above on separate pickups. Check the request lamp, door release, ramp contact, turn into the aisle and final parking position. Test alighting and boarding again after the space is free.
4. Try a busy bay. With one shared space, the wheelchair user should board first. With two usable spaces, check that both passengers can park and leave without blocking the aisle. Test each door layout and ramp variant.

### Diagnose a failed test

Launch with `RUST_LOG=info` and `OMSI_DEBUG_PAX=1`. See [setting environment variables](/docs/v0-5/player/command-line/#setting-environment-variables) and [finding the game log](/docs/v0-5/player/troubleshooting/#log-files).

| Search the log for | What to check |
| --- | --- |
| `no passenger cabin` | Check the active variant's file references and passenger path points. |
| `wheelchair ramp configured` | The game found a profile. Check `ramp=` during deployment to confirm it changes from `Stowed` to `Deployed`. |
| `no usable wheelchair geometry` | Check the hinge, direction of rotation, open width and nearby door on the same side. |
| `grounded=false` | Check the ramp tip height, slope and walkable pavement. Try another kerb. |
| `stroller bays derived` | Compare the logged bay centres with your floor plan. |
| `no stroller bay` | Read the reason that follows. Check for missing standing points, a narrow turn, missing backing or too little room for the adult. |

For the driver's view of the process, see [boarding and alighting with wheelchairs and prams](/docs/v0-5/player/passengers/#wheelchair-users-and-passengers-with-prams).
