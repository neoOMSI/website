---
title: "Testing a junction"
description: "Run AI traffic simulation, read the timeline and troubleshoot detectors."
---

Open **Map → Smart traffic lights**, select a junction and enable **Test AI traffic** beside **Reset** on the timeline. Playback starts automatically. Watch one approach through a complete cycle. A useful first test is whether the front car waits at the intended line, the queue forms behind it and the cars leave on green.

## Read the timeline

Every row represents a channel. The coloured blocks are phases. Read the colour **under the vertical playhead** and the numeric state at the right edge. The highlighted name identifies the channel selected for editing.

| Code | Timeline | Meaning |
| --- | --- | --- |
| 0–2 | Red | Stop |
| 3–5 | Amber | Ready, transitioning towards green |
| 6–7 | Green | Main green. Code 7 also lights the filter on a compatible head. |
| 8 | Green | Flashing amber on supported vehicle heads. Check the lamp and code as well as the timeline. |
| 9–11 | Amber | Transition towards red |
| 12 | Grey | Off |

On models with supported lamp definitions, the lenses on the head light up. A marker indicates the state for other models. On [heads with a filter arrow](../traffic-lights/#control-a-filter-arrow-separately), codes 1 and 4 also light the arrow. The channel colour summarises that phase.

For the [36 second example](../traffic-lights/), pause and move to **13 s**. Main should be amber and Side red. At **16 s** both should be red. At **20 s** Main should be red and Side green. At **36 s** the cycle returns to its start.

## Replay a problem

- Use **Pause** and **+1 s** to inspect a change. Run at **1×** for a close look or **5×** to watch several cycles.
- Use the slider to jump to a signal time. Seeking restarts the cars at that point. Use **Reset** and play through the cycle to compare how queues develop.
- **Simulate all junctions** runs controllers across the map. Cars run independent tests at loaded junctions. They use adjoining roads where available and short approach sections elsewhere.

Watch the flashing amber indicators at the front and rear of each car. **Junction Editor → Paths → Geometry → Indicator** sets the native path value (0 for none, 2 for left, 3 for right). Choose the driver's left or right on both UK and continental maps. Studio can infer a turn from the approach and exit when the path has no assigned indicator. To override a single lane in the preview and in compatible neoOMSI builds, use **AI paths → Vehicles → Path Rules → Indicator**. **None** suppresses automatic turn signalling on that lane. **Default** clears the override.

The temporary cars follow vehicle paths, accelerate, brake, queue and request signals. They are a local test of junction behaviour. They do not run vehicle scripts, scheduled bus services or complete journeys across the network.

## Test a detector

In **Signals**, select a channel and inspect **Approach (m)**. This sets the distance for detecting approaching traffic. Use the native approach setting for traffic lights. For a moving gate, [set the barrier distance](../objects/#set-the-barrier-detection-distance) to request it from the front of the vehicle in a compatible neoOMSI build. Check with a long bus as well as a car. Use **Request selected channel** to provide a manual request during playback. Clear the request to compare a cycle with no demand. Disable test cars to isolate manual input.

For a detector event, choose **+ Event**, set the signal index to check and enter the time in seconds. Set the condition to **1** for absence or **0** for presence. Enter a jump target in cycle seconds or **−1** to hold. Test the event with the request both on and off before adding another.

## When a lamp or car looks wrong

| Symptom | Check |
| --- | --- |
| The lamp disagrees with the lane | Click the lane and read **Controlled by**. Select that channel in **Heads**. Verify the highlighted object ID and the direction the head faces. |
| A car stops too early or midway through the turn | Trace each connected segment and check for a second controlled path. Assign the intended stop line and clear unintended controls. |
| The last phase looks too long or disappears | Compare the phase total with **Cycle**. A short list holds its final phase. A long list is cut off at the next cycle. |
| Time sticks or jumps | Inspect detector events, request state and jump targets. |
| The list is missing a head | Load the relevant tiles, show attached objects and check the head's controller link. |
| No car reaches an exit | Check vehicle path direction, continuity and width. A painted road alone supplies no route. |
