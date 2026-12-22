---
title: "Passengers"
description: "How to board wheelchair users and passengers with prams, use the ramp, and adjust passenger settings in neoOMSI 0.5.0 Nightly."
---

neoOMSI fills bus stops and pavements from the map's timetable and stop objects. You can
choose between two rule sets: OMSI 2's own, or neoOMSI's, which make stops fill and empty
more like real ones. This page explains both and lists the settings that change them.

How passengers choose their place in the bus, which doors they use and how they move is
described in the user guide under [Passenger seating](/docs/v0-5/player/user-guide/#passenger-seating) and
[Passenger models and movement](/docs/v0-5/player/user-guide/#passenger-models-and-movement).

If passengers ignore a bus with a custom sign, check [which service the game uses for boarding](/docs/v0-5/player/custom-destination-displays/#passenger-boarding).
With a HOF loaded, the cab controller determines the service even if the sign shows a different destination.

## Wheelchair users and passengers with prams

Making a bus? See [how to set up bays, ramps and request buttons](/docs/v0-5/creators/wheelchairs-and-strollers/).

Open **Options → Gameplay → Passengers** in the start menu or press `Esc` during a drive.
**Wheelchair Passengers** and **Stroller Passengers** are both on by default.
The game calls prams and pushchairs **strollers**. Each switch has its own chance slider
that appears when you turn it on.

| Setting | Default | How often to expect someone |
| --- | --- | --- |
| **Wheelchair passenger chance** | 20% | About one trip in five on a suitable bus. After the passenger gets off, the game checks the chance again for a later stop on the same trip. |
| **Stroller passenger chance** | 10% | Each eligible adult who starts waiting has a one in ten chance of bringing a pram. After one appears, there’s a ten-minute pause before another can appear. |

A higher stroller chance also shortens the pause. At **20%** it lasts five minutes.
At **100%** the next eligible adult brings a pram, then the game waits one minute.
Setting either slider to **0%** stops new passengers of that type appearing.
See [Passenger options](/docs/v0-5/player/options/#passengers) for the settings file keys.

### Door and ramp requests

On buses with a request button, passengers can press it once you’ve stopped.
A passenger with a pram only needs their door open. A wheelchair user can still
request the ramp when the door is open. With the door open and the ramp down,
neither passenger needs to press the button.

### Picking up a wheelchair user

1. Stop close to the kerb with enough clear pavement for the ramp. Look for
   **Wheelchair boarding requested. Deploy the ramp.**
2. Open the door fitted with the ramp. Depending on the bus, this may be the front or a
   middle door. Use the bus’s ramp control or click the folding ramp on buses with a manual one.
3. Wait until the ramp rests on the pavement. Give anyone in the bay time to move and
   let the wheelchair user board. Handle any ticket sale as usual.
4. Once the passenger is clear of the doorway, stow the ramp and close the doors.

When you see **Wheelchair exit requested**, stop at the requested stop, open the ramp
door and deploy the ramp again. Leave it down until the passenger is clear.

### Picking up a passenger with a pram

When **A passenger with a stroller wants to board** appears, open or release the door
serving the bay. On a single-door bus, the passenger joins the front queue. On a bus
with several doors, they may use another entrance while passengers continue boarding
at the front. If the door is passenger-operated, release it so the passenger can open it.

**Prams can board without a ramp.** If the ramp is already down at their door, they can
use it. The adult can buy or validate a ticket if they pass the equipment. When you get
a stroller exit request, open the same door at the next stop and allow time for the
passenger to back the pram out.

### Who gets the bay?

Wheelchair users have priority when both passengers need the same space. If there’s
only room for one, the passenger with the pram waits at the stop. Both can travel if
the bus has two suitable bays or one bay large enough for both with the aisle clear.

If a wheelchair user needs an occupied bay, passengers there look for another seat,
then a standing place. If there’s nowhere else, they may get off. A passenger with
a pram occupying the wheelchair space can also get off to free it. Keep the doors
open while they move.

### If nobody appears or boards

- **No wheelchair user?** Check that the bus has a working ramp and a usable wheelchair
  space. Even at 100%, you still need a passenger waiting for your service. A wheelchair user can join at a later stop.
- **No prams?** Check **Procedural passenger animation** under **Options → Gameplay → Passengers**. It must be on for new stroller passengers to appear. Allow time for
  new adults to arrive after changing the setting.
- **Someone is still waiting?** Check your [destination](/docs/v0-5/player/custom-destination-displays/#passenger-boarding)
  and the door they’re waiting at. For a wheelchair, check that the ramp reaches the
  pavement and the way onto it is clear. For a pram, the game needs a clear route to a
  space that fits both the pram and the adult. This can vary between versions of the same bus.

## Choose the rule set

**Options → OMSI parity → Passengers as in OMSI** selects the rules. It is off by default.

| Behavior | neoOMSI rules (default) | **Passengers as in OMSI** |
| :-- | :-- | :-- |
| Which stops fill | Stops within the **Passenger simulation distance** | Only stops on the nine tiles around you |
| AI buses | Already carry riders when they appear | Start empty |
| How many wait at a stop | Every line due there adds people, up to the **Boarders per bus** limit per call | At most one line's worth of people |
| When people arrive | Over the time since that line's last bus, all there when the bus is due | As in OMSI 2 |
| People appearing | Nobody appears at a waiting place in view closer than 120 m | As in OMSI 2 |
| Waiting passengers | Give up and go home eventually | Never give up |
| Rain and snow | Keep some pedestrians indoors | No effect |

In [`settings.toml`](/docs/v0-5/player/user-guide/#settings-file) the option is `passengers` under
`[parity]`: `true` uses OMSI's rules, `false` neoOMSI's.

## How stops fill up

Both rule sets take the number of people a stop wants from the same sources:

- the calls of timetable trips at that stop: a call starts to count shortly before it is due
  and stops counting once a bus has served it, or once it is 40 minutes late;
- the stop object's passenger numbers in the map (see [For map makers](#for-map-makers));
- the map's hourly passenger density and the **Passengers** slider of the in-game **World**
  page.

With neoOMSI's rules, these points also apply:

- **Lines.** People wait for their own line. A bus of another line that goes to their
  destination passes them by. A bus without a duty (for example your own bus without a
  timetable) takes anybody going its way.
- **Interchanges.** A stop served by several lines fills with people for every line due,
  so it gets busier than a stop of a single line. No stop takes more than a quarter of
  **Humans max count**. At such a stop, some riders who get off stay to change lines (up to
  **Riders changing lines**).
- **Late or missed buses.** People take any bus going their way once their line's bus has
  left without them, no call of their line is due any more, or it is more than 10 minutes
  late.
- **Left behind.** People that a full bus could not take wait up to 20 minutes and board
  the next bus at that stop first.
- **Giving up.** A waiting passenger gives up once 1.25 times the gap between their own
  call and the line's next comparable call has passed since their call, or an hour after
  their call if there is none, but never before their own call is 40 minutes late.
- **Out of sight.** Nobody appears at a waiting place you can see from close by. People walk
  in along the footpath, and **Passers-by who wait** sets how many of them stop to wait while
  the others walk past. Pedestrians within 40 m who go by bus may join the stop. How many wait
  in all still comes from the stop's demand: the rest arrive out of sight.
- **Weather.** Rain and snow keep pedestrians indoors: in the heaviest rain or snow only the
  share set by **Pedestrians out in heavy rain** stays out, lighter rain keeps fewer
  indoors.

## Settings

All of these can be changed in the game. In [`settings.toml`](/docs/v0-5/player/user-guide/#settings-file)
they are stored under `[passengers]`, apart from `passengers` under `[parity]`. The ranges
in the table are what the file accepts; the sliders in the game cover less (for example
**Boarders per bus** 20 to 200, **Longest arrival time** 2 to 30, **Passengers** 0.25 to 2).

| Option | Where | Key | Default | Effect |
| :-- | :-- | :-- | :-- | :-- |
| **Passengers as in OMSI** | **Options → OMSI parity** | `[parity] passengers` | `false` | Uses OMSI 2's rules instead of neoOMSI's |
| **Boarders per bus** | **Options → OMSI parity → neoOMSI passenger rules** | `own_bus_load` | `97` | The most people one bus takes on at a stop (a 12 m city bus with 33 seats and 64 standing places). 1 to 400 |
| **Riders changing lines** | **Options → OMSI parity → neoOMSI passenger rules** | `own_transfer_share` | `0.4` | Share of riders getting off at an interchange who stay to change lines. 0 to 1 |
| **Passers-by who wait** | **Options → OMSI parity → neoOMSI passenger rules** | `own_passer_share` | `0.15` | Share of the people walking up to a stop in view who stop there to wait. It does not change how many wait in all; use **Passengers** for that. 0 to 1 |
| **Pedestrians out in heavy rain** | **Options → OMSI parity → neoOMSI passenger rules** | `own_rain_out` | `0.5` | Share of pedestrians still out in the heaviest rain or snow. 0 to 1 |
| **Longest arrival time** | **Options → OMSI parity → neoOMSI passenger rules** | `own_arrival_minutes` | `10` | How many minutes before a bus its passengers start coming to the stop. Shorter intervals between buses shorten it. 2 to 60 |
| **Passenger simulation distance** | **Options → Gameplay** | `simulation_distance` | `medium` | How far stops and running buses carry passenger demand (neoOMSI rules only) |
| **Humans max count** | **Options → Gameplay**, or the in-game **World** page | `max_humans` | `200` | The most people on the map at once: waiting, walking and riding |
| **Passengers** | In-game **World** page | `density` | `1.0` | Scales how many passengers wait at the stops. 0 to 5 |
| **Passengers hail buses** | **Options → Gameplay** | `hail_buses` | `true` | Passengers near the kerb turn towards a suitable approaching bus and hold an arm out until they board or the bus passes |
| **Pedestrians and passengers** | **Options → Gameplay** | `humans` | `installed` | `installed` uses all installed people, `map` only those listed in the map's `humans.txt` |

The five **neoOMSI passenger rules** values have no effect while **Passengers as in OMSI** is
on.

**Passenger simulation distance** has these values:

| Value | Key value | Range |
| :-- | :-- | :-- |
| **Short (450 m)** | `short` | 450 m |
| **Medium (900 m)** | `medium` | 900 m |
| **Long (1,800 m)** | `long` | 1,800 m |
| **Whole map** | `whole_map` | Tracks distant demand without loading scenery |

Animated people still count against **Humans max count**, whatever the distance. If buses
near you show fewer passengers than their passenger count, raise **Humans max count**;
higher values use more CPU and memory. At most half of **Humans max count** walk the
pavements. In a LAN session the host keeps a separate set of people around each player.

**Pedestrians and passengers** takes effect from the next map start. With `map`, people
listed twice in `humans.txt` appear twice as often. If the list names nobody that is
installed, all installed people are used. The setting is not used with the realistic
passenger models.

## For map makers

| Map data | Used for |
| :-- | :-- |
| Bus stop object, first string after the name | Most people waiting at the stop (default 1) |
| Bus stop object, second string after the name | Fewest people waiting at the stop (default 0) |
| Bus stop object, third string after the name | How many people get off there, relative to other stops; without it, the mean of the first two |
| `[trafficdensity_passenger]` in `global.cfg` | Hourly factor for waiting passengers and pedestrians |
| `[priority]` of a line | Whether AI buses run the line (see [Behavior details](/docs/v0-5/compatibility/#ai-priority-scheduled)) |
| `humans.txt` | Which people appear when **Pedestrians and passengers** is set to the map's list |

Numbers are rounded. Each stop picks its own number of waiting people between the fewest and
the most. Passengers choose where to get off by the third number: a stop with twice the
number gets twice the riders.

`[trafficdensity_passenger]` entries are pairs of an hour and a factor. Between two entries
the factor is interpolated; before the first and after the last entry the nearest factor
applies. A map without entries uses 1. The factor scales:

- the number of people a stop wants, together with the **Passengers** slider;
- how many pedestrians a footpath carries: fewer than 0.01 people per metre, times the
  path's density rule and the hour's factor. With neoOMSI's rules, rain and snow lower this
  further.

The **Passengers** slider does not change the number of pedestrians on footpaths.
