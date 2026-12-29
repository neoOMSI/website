---
title: "Options and features"
description: "Reference for neoOMSI gameplay, graphics, interface, updates, driver profiles, navigator map, and photography mode."
---

This page describes neoOMSI's own options and features, grouped as in **Options**. Open
**Options** from the navigation rail on the left of the start menu, or from the in-game menu
(`Esc`). Most changes apply at once; options marked "next start" apply the next time the game
starts. Each option's description also shows its default.

Each option is saved in [`settings.toml`](/docs/v0-5/player/user-guide/#settings-file). The tables give the
TOML section and key, so you can also set an option by hand. Keys and controllers are on
[Controls](/docs/v0-5/player/controls/). Graphics quality, upscaling, passenger seating and models, and trip
evaluation are in the [User guide](/docs/v0-5/player/user-guide/).

## Gameplay

| Option | What it does | `[gameplay]` key | Default |
| --- | --- | --- | --- |
| **Maintenance** | How fast vehicles wear: **Infinite (no wear)**, **Very bad**, **Bad**, **Normal** or **Good**. Next start | `maintenance` | `0` (Infinite) |
| **Passengers pay the exact fare** | Passengers pay the exact amount, so you give no change at the cash desk | `exact_fare` | on |
| **Boarding** | How passengers get their tickets: **Pay and take the ticket**, **The driver sells the ticket** or **Just walk in** | `boarding` | `auto` |
| **Automatic IBIS** | Enters the selected tour into the IBIS for you | `auto_ibis` | off |
| **Switches by route** | A tram sets the switches ahead for the route its IBIS is set to. You can still set them by key or with the mouse (see [Switches by route](#switches-by-route)) | `tram_points_by_route` | on |
| **Strict AI stop positions** | AI buses held short of a stop by a red light or traffic wait until they reach the stop before opening their doors. Behind another bus at a stop they may still open up to 10 m short. Off is the OMSI 2 behaviour that maps are built around | `ai_strict_stops` | off |
| **Torch** | **Head torch** or **Portable torch** (see [Torch](#torch)) | `torch_mode` | `head` |
| **Collisions with objects**, **Collisions with vehicles**, **Collisions with pedestrians** | Switch each kind of collision on or off | `collision_objects`, `collision_vehicles`, `collision_pedestrians` | on |

### Switches by route

With **Switches by route** on, a tram or train sets the switches ahead of it, about 30 m
before its front reaches them, for its route:

- The route is the one typed into the IBIS (the route of the bus's depot file). The switches
  follow a timetable trip of that line that runs this route to its destination.
- Without a route in the IBIS, or when no trip of the timetable runs it, the switches
  follow the trip of your duty. On a duty, a route of another line than your duty's does
  not count.
- Without a duty and without a route the timetable knows, nothing is set for you.

Each switch is set the way you would set it, by clicking it, so the map's switch scripts
treat it as the driver's choice. A switch whose script sets it from a traffic light is not
touched: your vehicle asks for the light of its branch, and the switch turns when the light
changes. If a switch's script turns it back after three clicks, it is left to the script
for 30 seconds. A switch that a vehicle stands on, or that an AI train is setting, is not
changed.

On a map without `[realrail]`, whose switch objects do not steer the vehicle, the tram takes
the branch of its route at a fork, unless your indicator picks a branch whose path has a
matching `[blinker]`.

To set the next switch yourself, use the keys in [Trams and trains](/docs/v0-5/player/controls/#trams-and-trains).
That works with **Switches by route** off too. OMSI 2 itself has neither: there, only AI
trains set switches and the driver clicks them.

### Torch

The torch lights 3.5 metres ahead. Switch it on and off with **Toggle torch** in Quick Access
(tap `Alt`). The **Head torch** follows your view; the **Portable torch** is aimed with the
cursor. The beam stays still while the in-game menu or a dialog is open.

### Traffic

These apply from the next start. They are stored under `[ai]`.

| Option | Choices | `[ai]` key | Default |
| --- | --- | --- | --- |
| **Unscheduled traffic** | 25 % to 200 % of the map's traffic | `unsched_factor` | `1.0` (100 %) |
| **Scheduled traffic** | **All**, or at most 10, 25 or 50 timetable buses | `max_scheduled` | `0` (All) |
| **Parked vehicles** | **None**, **Every space**, or at most 35, 100 or 250 | `max_parked` | `0` (Every space) |

When you choose a tour, the service selector offers **Keep scheduled bus running**. Turned on,
the AI bus that runs your tour in the timetable keeps running alongside you instead of being
removed. It is stored as `keep_ai_bus` under `[timetable]` (default off).

### Passengers

Open **Options → Gameplay → Passengers**. To adjust how often wheelchair users or
passengers with prams appear, turn on the corresponding switch and set its slider
from 0% to 100%. See [boarding, ramps and shared bays](/docs/v0-5/player/passengers/#wheelchair-users-and-passengers-with-prams)
for what to do at a stop.

| Option | What it does | `[passengers]` key | Default |
| --- | --- | --- | --- |
| **Wheelchair Passengers** | Wheelchair users can board and leave your bus using its ramp | `wheelchair` | on |
| **Wheelchair passenger chance** | Chance per trip, checked again after a wheelchair user gets off | `wheelchair_chance` | `0.2` (20%) |
| **Stroller Passengers** | Adults with prams or pushchairs can board when a suitable bay is free | `stroller` | on |
| **Stroller passenger chance** | Chance per eligible new waiting adult. The default includes a ten-minute pause after each pram appears | `stroller_chance` | `0.1` (10%) |
| **Procedural passenger animation** | Enables procedural poses and allows new stroller passengers to appear | `ik` | on |
| **Passenger simulation distance** | How far stops and running services carry passenger demand: **Short (450 m)**, **Medium (900 m)**, **Long (1,800 m)** or **Whole map**. *Whole map* tracks distant demand without loading scenery | `simulation_distance` | `medium` |
| **Passengers hail buses** | Passengers near the kerb turn towards a suitable bus and hold an arm out until they board or the bus passes | `hail_buses` | on |
| **Humans max count** | The most animated people at once: waiting, walking and riding. Raise it if nearby buses show fewer passengers than they carry; higher limits use more CPU and memory | `max_humans` | `200` |
| **Pedestrians and passengers** | **All installed humans**, or only those in the map's `humans.txt`. Not used with RealisticPax; from the next map start | `humans` | `installed` |

Seating, rear-door boarding, passenger models and movement are described in the
[User guide](/docs/v0-5/player/user-guide/#passenger-seating).

### Driving

**Options → Gameplay → Driving**:

| Option | What it does | Section and key | Default |
| --- | --- | --- | --- |
| **Road Feedback** | Road and suspension vibration through a supported wheel or controller. Experimental: turning it on asks you to confirm. Force feedback must be on too | `[gameplay]` `road_vibration` | on |
| **Road Feedback Intensity** | 1 (gentle) to 5 (strong) | `[gameplay]` `road_vibration_intensity` | `3` |
| **Kerb Interaction** | Kerbs push the steering and give wheel or controller feedback. Off removes the steering push and its feedback; the bus still collides with kerbs | `[gameplay]` `kerb_interaction` | on |
| **Kerb Interaction Intensity** | 1 (gentle) to 5 (strong) | `[gameplay]` `kerb_interaction_intensity` | `3` |
| **Automatic clutch** | Works the clutch for you | `[gameplay]` `auto_clutch` | on |
| **Automated manual transmission** | Shifts a manual gearbox for you, by engine speed | `[gameplay]` `auto_shift` | off |
| **Momentary gear buttons** | Hold a gear button to stay in that gear; releasing it returns to neutral | `[gameplay]` `momentary_gears` | off |
| **Keyboard brake stays applied** | The brake stays on until you press the throttle | `[controls]` `brake_hold` | on |
| **Indicators cancel themselves** | The bus's script switches the indicator off after a turn | `[controls]` `blinker_cancel` | on |
| **Linear keyboard steering** | Keyboard steering turns at a constant rate, as in OMSI | `[controls]` `steering_linear` | off |
| **Classic keyboard steering** | The wheel stays where the keys left it; you steer back yourself | `[controls]` `old_steering` | off |
| **Speed-dependent keyboard steering** | The steering keys act more slowly at higher speeds | `[controls]` `red_steer_spd` | off |

### Tram overhead wires

Trams with pantograph data touch the map's overhead wires: they have power only while a
raised pantograph touches a wire. A tram without such data keeps power everywhere, as in
OMSI 2. Both options apply when a map is loaded. See how it works and how to build vehicles and maps for it in
[Trams](/docs/v0-5/creators/trams/).

| Option | What it does | `[gameplay]` key | Default |
| --- | --- | --- | --- |
| **Tram pantographs touch the wires** | Off, a raised pantograph always has power | `catenary` | on |
| **Staggered tram wires** | The wires run from side to side above the track, as on real lines. OMSI 2 maps lay them straight | `catenary_zigzag` | off |

## Camera

Most camera options are self-explanatory in the game. Head tracking and free look are
described on [Controls](/docs/v0-5/player/controls/#head-tracking).

### Seat and mirrors

**Adjust the seat in the cockpit...** (also **Seat and mirrors** in the in-game menu) sets the
seat, the mirrors and the field of view of the current vehicle with a live preview. You can
save the result for this vehicle only or as a named preset.

- **Seat**, **Mirrors** and **Presets** are the panel's three tabs.
- Click a slider's track to move it there, or drag from its name to move it from where it is.
  The mouse wheel and the arrow keys change it in steps, finer with `Shift`.
- A changed value gets a small reset button at the end of its row. It puts that value back to
  the default.
- The round reset button at the top (or `R`) goes back to your **saved** seat and mirrors for
  the open tab.

The field of view set here is a setting of the seat. It is separate from the zoom of the mouse
wheel, which [the camera reset](/docs/v0-5/player/controls/#views-and-camera) puts back.

## Graphics

The [User guide](/docs/v0-5/player/user-guide/#graphics-and-frame-rate) explains the quality options and
upscaling. These options are neoOMSI's own:

| Option | What it does | `[graphics]` key | Default |
| --- | --- | --- | --- |
| **Smoke** | **All vehicles**, **Own vehicle only** or **Off**. As in OMSI, *Own vehicle only* also hides the smoke of map objects | `smoke` | `all` |
| **Envmap pictures** | Shows the reflection pictures that vehicles and objects bring (OMSI's envmaps). Off: paint, chrome and glass reflect only the real-time surroundings | `envmaps` | on |
| **Paint reflections** | Glossy paint and chrome mirror the street and nearby vehicles, not only the sky. Not where an envmap picture is shown instead (see **Envmap pictures**). Off in the *Low* preset | `paint_reflections` | on |
| **Texture memory** | How much memory textures may use: **Automatic**, or 500 MB to 24 GB. *Automatic* takes a share of the system and graphics memory | `texture_memory` | `0` (Automatic) |

### Mirrors

Two kinds of mirrors are available. **Upgraded Mirrors** chooses between them and needs a
restart.

| Option | What it does | `[graphics]` key | Default |
| --- | --- | --- | --- |
| **Upgraded Mirrors** | 1024 px mirrors with their own refresh rate and anti-aliasing | `upgraded_mirrors` | off |
| **Mirrors** (classic) | Mirror resolution: **Off**, **Low (128)**, **Normal (256)**, **High (512)**, **Very high (1024)** | `mirror_size` | `256` |
| **Mirror refresh** (classic) | How often the mirrors are redrawn: **Frozen**, **Economy** or **Full** | `mirror_refresh` | `full` |
| **Target mirror refresh** (upgraded) | 20 to 60 updates per second for visible mirrors. Fisheye cameras share up to 15; several visible mirrors can lower it. VR has its own setting | `mirror_target_fps` | `30` |
| **Mirror anti-aliasing** (upgraded) | **FXAA** or **Off**, independent of the main view | `mirror_aa` | `fxaa` |

## Interface

| Option | What it does | `[ui]` key | Default |
| --- | --- | --- | --- |
| **Language** | The language of the game interface | `language` | English |
| **Units** | **Metric (km/h, km, °C)**, **UK (mph, miles, °C)** or **Imperial (mph, miles, °F)** | `units` | `metric` |
| **Game interface size** | The size of the texts, the menu, the timetable and the navigator | `scale` | `1.0` (100 %) |
| **Interface opacity** | How opaque the backgrounds of the interface are | `opacity` | `0.85` (85 %) |
| **Corner rounding** | How round the corners of menus, panels and buttons are. 0 % makes them square | `corners` | `0.8` (80 %) |
| **Panel spacing** | The space between the menu panels and the edge of the window. 0 % puts them edge to edge | `spacing` | `1.0` (100 %) |
| **Background blur** | How much of the blurred picture behind the menus shows through. 0 % makes them solid | `see_through` | `1.0` (100 %) |
| **Discord status** | Shows on Discord what you are playing: the map, line or tour, and the bus | `[discord]` `status` | on |

neoOMSI comes with ten languages: English, Deutsch, Français, Čeština, Türkçe, Polski,
Nederlands, Português (Portugal), Português (Brasil) and 简体中文. The list shows how much of
each is translated; untranslated texts appear in English. In the file, a language is stored by
its code: `en`, `de`, `fr`, `cs`, `tr`, `pl`, `nl`, `pt-pt`, `pt-br` or `zh-cn`.

### Info bar and timetable window

The info bar along the top shows the time with seconds, your delay, the next stop and its
departure, a stop request, the line and destination, the tour, speed, passengers, fuel and
temperature. Each can be switched off under **Info bar**; for example **Tour** (`info_tour`, on
by default) shows the number or name of the tour you are driving.

The timetable window lists the stops of your trip with the next one marked, and the next trip
at its foot. It has its own options under **Info bar**:

| Option | What it does | `[ui]` key | Default |
| --- | --- | --- | --- |
| **Timetable window with the timetable view** | The timetable view key (`Insert`) also opens the window. Off, the key only switches to the bus's timetable camera; the window then opens with **Show/hide timetable window** or the **Timetable** button in Quick Access | `timetable_with_view` | on |
| **IBIS codes in the timetable window** | Shows what to type into the IBIS for this trip and the next: the line and its route, or the destination | `timetable_ibis` | off |

The IBIS codes come from the bus's depot file (`.hof`), so a special IBIS may want them typed
differently. Nothing is shown when the depot file has no match for the trip.

## Game & Updates

neoOMSI updates itself from its GitHub releases. Mods and content in the game folder are not
touched by an update.

| Option | What it does | `[launcher]` key | Default |
| --- | --- | --- | --- |
| **Check for updates automatically** | Looks for a new version when the game starts | `update_check` | on |
| **Update channel** | Which releases to check: **Stable**, **RC** (release candidates) or **EA (Nightly)** | `update_channel` | `stable` |
| **Install updates automatically** | Installs a new version as soon as it is found | `update_auto` | off |
| **Check for updates** | **Check now** looks for a new version | | |
| **Current version** | The version you are running | | |

Before an update, neoOMSI shows the release notes of the new version and of the previous
versions on the channel. **Update to** downloads it, installs it and restarts the game. If the
version is older than yours (after switching to another channel), the dialog says the update
is a downgrade.

**Coming from openOMSI** (shown when openOMSI is installed) takes its gamepads, steering wheels
and key bindings. Mods and plugins are described under [Modding](/docs/v0-5/player/user-guide/#modding).

### HOF Organiser

Open **Options → Game & Updates → HOF Organiser** to organise depot files (`.hof`)
from your OMSI 2 installation. The organiser scans the `Vehicles` folders, suggests which
maps each HOF belongs to, and copies the reviewed files into neoOMSI's library. You can
import files from several buses and maps in one batch.

#### Default HOF for your bus

Leave **Depot file** on **Automatic** when choosing a bus. neoOMSI looks for a HOF assigned
to that bus variant on the map, then one assigned to its vehicle folder. If neither has an
assignment, it checks which files suit the bus's destination display. For example, the IBIS
and MasterSwitch versions of the V3D E200 can use different HOFs on Bowdenham V5.

If there's one recommendation, neoOMSI loads it. If several files match equally well,
you can pick one yourself. Leaving it on **Automatic** uses the usual depot lookup in that case.

To set your own default, open **All HOF files** and select the file you want to use.
neoOMSI remembers your choice for that bus variant on that map and gives it priority
the next time you spawn. Choose another file to change it. If the saved file is removed,
neoOMSI goes back to its recommendations.

#### Scan and assign HOFs

1. Select **Scan OMSI 2** to find HOF files in your OMSI 2 vehicle folders.
2. Review each file's suggested map assignment and the destination filename before importing.
   Exact map-name matches take precedence over depot references found in other maps.
3. Change an assignment if needed. Choose **All Maps** for a HOF that should be available
   on every map, or leave a file unassigned to skip it.
4. Select **Run import plan**, then **Import files** to copy the assigned HOFs. The import
   processes assignments across all pages, not just the page currently shown.

Identical HOFs can share one imported file; bus-specific variants are retained. Skipped
and unassigned originals are not removed. Use the **HOF file filter** to review files
without an assignment, including unreadable files, or return to **Show all HOFs**.

#### Keep, back up or remove originals

After a successful import, choose what to do with the original HOFs in OMSI 2:

- **Keep originals** leaves the source files in their vehicle folders.
- **Remove originals** removes eligible originals only after the corresponding imports
  have been verified.
- **Back up to ZIP and remove** creates and verifies a ZIP backup before removing
  eligible originals.

Only verified imports are eligible for removal. Files that were skipped or left
unassigned remain in their original locations.

#### Restore a backup

Choose **Restore HOF backup**, select the ZIP file with **Choose ZIP**, and restore its
HOFs to their original OMSI 2 vehicle folders. **Existing files are kept**, not
replaced. Run **Scan OMSI 2** again afterwards to refresh the organiser's results.

#### New maps and updated files

When a new map is installed, neoOMSI can prompt you to scan for its HOFs. After a scan,
**Show new and updated HOFs** filters for new files, changed files, and files whose
suggested map assignment has changed since the previous scan. If a bus's imported HOFs
change, neoOMSI can offer to **Copy updates** into its library.

## OMSI parity

| Option | What it does | `[parity]` key | Default |
| --- | --- | --- | --- |
| **Passengers as in OMSI** | Fills stops and pavements exactly as OMSI 2 does. Off uses neoOMSI's own rules: people gather over each line's interval, interchanges fill with every line due, running buses already carry riders, and nobody appears in view | `passengers` | off |

With it off, **neoOMSI passenger rules** fine-tune those rules: **Boarders per bus**, **Riders
changing lines**, **Passers-by who wait**, **Pedestrians out in heavy rain** and **Longest
arrival time**.

## Privacy and diagnostics

**Share anonymous performance reports** (`performance_reports` under `[privacy]`, off by
default) sends anonymous performance data after each session; see the
[privacy notice](https://neoomsi.com/privacy/telemetry/).

## Time and weather

These are on the in-game menu's **World** page.

| Option | What it does | `[gameplay]` key | Default |
| --- | --- | --- | --- |
| **Real-time sync** | The game's date and time follow your computer's clock. The time cannot be changed while it is on | `time_sync` | off |
| **METAR sync** | The weather follows the real weather report (METAR) of an airport, updated every 10 minutes | `metar_sync` | off |
| **METAR source** | The airport, as a 4-letter ICAO code. Empty: the airport nearest to the map | `metar_station` | empty |

**Refresh now** fetches the report again; **Load once** loads it without keeping the weather
in sync. The reports come from aviationweather.gov. When no report can be loaded, the weather
is a clear day. In a LAN session the host sets the clock and the weather.

The start menu has the same choice under **Time & weather**: **AIRPORT (ICAO)** with **Live
updates (every 10 minutes)**.

## Driver profiles

Your driver profile records your drives: level and XP, **Hours driven**, **Distance**, **Stops
served** and **On time**, ratings for **Driving**, **Comfort** and **Ticket selling**, and a
**Trip history** with details for each trip. Choose
the profile from the driver button at the bottom of the start menu's navigation rail, or with **Driver** on the
in-game menu's **Vehicle** page. The chosen profile stays selected.

- **New driver** creates a profile.
- **Merge profiles...** moves the statistics, XP and history of other profiles into the
  current one and removes them from neoOMSI. A recovery backup is saved first.

Profiles are OMSI's driver files (`Drivers/*.odr`). neoOMSI reads them from your OMSI 2
folder and saves to the `Drivers` folder of its content folder; OMSI 2's own files are not
changed.

## Start menu

The navigation rail on the left leads to **Start**, **Multiplayer** and **Options**, and holds
the update button, your driver and **Quit**. A waiting update also shows as a banner at the top
right.

The **Start** page shows your drive on one card: the destination, then **Route**, **Vehicle**
and **Time & weather** as rows that each open their step, then **Drive** and **Continue where
you left off**. Beside it stands the bus, with its name above it and **Driver**, **Passenger**
and **External** at the foot to look at it from inside or outside. From inside the bus, the card
gets smaller and moves to the bottom left to leave the view free.

Choose a map, a vehicle and how the drive starts:

- The map and vehicle lists show the folder each one comes from. **Vehicle details** shows the
  vehicle's **Description** and **Vehicle file**.
- Choose **LINE**, **TOUR** and **FIRST TRIP**. **By start time** picks the trip for the
  chosen time. **NEXT DEPARTURES** lists up to 40 next passenger trips of all lines from the
  chosen start time, with each trip's destination sign; picking one sets line, tour and trip.
- **START POINT** chooses where you start; **Automatic (nearest to the first stop)** is the
  default. **Start on foot (no bus)** starts without a bus.
- Maps, timetables, buses, repaints and depot files refresh by themselves while the start
  menu is open, so you can add content without restarting.

### Fleet number and number plate

In **Start → Vehicle**, choose your bus and expand **Vehicle details**. You can
set either field on its own or enter both before you start a new drive.

1. If **Only fleet numbers from the map's AI list** is ticked, untick it to
   unlock manual entry.
2. Choose **Fleet number → Enter a fleet number manually…**.
   You can use letters and leading zeroes, such as `00A17`, even if the bus
   has no fleet list.
3. Choose **Number plate → Enter a plate manually…** to type a registration
   such as `AB12 CDE`.

For each entry, use `Backspace` to clear any existing text, type up to 24
characters and press `Enter`. To undo a manual choice, pick **Automatic** or
choose a value from the list.

The map option only appears if the map lists the bus. When enabled, it limits
fleet numbers, plates and repaints to the map's entries for that bus. It is
off by default (`map_fleet` under `[start_menu]`).

Already driving? [Change either number from the Alt menu](/docs/v0-5/player/controls/#change-the-fleet-number-and-number-plate).

### Setvar editor

A *setvar* is a number that a repaint uses to configure part of a bus. For
example, a bus might use `vis_tailLightType` to choose a rear light style.
The editor lists settings used by the bus's repaints that its scripts
recognise. You may see an option used by another livery on the same bus.
Check the bus's repaint guide for the available values.

#### Find and change a setting

1. Open **Start → Vehicle → Select a vehicle** and choose your bus. Pick a
   named **Livery** if you want to save changes to that repaint.
2. Open **Setvar editor** just below **Vehicle details** and wait for the
   bus preview to load.
3. Search for part of a variable name, such as `tail`. Clear the search to
   see all the supported settings for this bus.
4. Use **−** or **+** to change a value by one. For an exact value, click
   the number, type it and press `Enter` or `Tab`. Decimals can use a point
   or a comma. Press `Esc` to cancel the entry.
5. Check the bus preview as you go. Changed rows are highlighted.

For example, if the bus supports `vis_tailLightType` and its repaint guide
lists `3` as a light style, note the original value, enter `3` and press
`Enter`. Look at the rear of the bus in the preview. To undo just that edit,
enter the original value again. The highlight clears and your other edits stay.

#### Try, save or reset your changes

- **Use for this session** keeps the settings for this bus and livery until
  you quit neoOMSI. This is the only option for **Automatic** livery. Session
  changes apply to new single-player drives. They do not carry over to career
  drives, saved situations or multiplayer.
- **Save to repaint** writes the changes to the selected repaint's `.cti`
  file and keeps a `.bak` backup beside it. Windows may ask for permission.
  If you cancel or the save fails, your session changes are kept.
- **Reset** clears all unsaved changes for this bus and livery, including
  rows hidden by your search. It does not undo a save to disk.

If the editor is missing, turn off **Start on foot (no bus)**. If the list
is empty even with the search cleared, the bus has no supported repaint
setvars. To enable **Save to repaint**, choose a named livery, wait for the
preview and change a value. The repaint must be in a single writable `.cti`
file outside an archive. If the file has changed since you opened the editor,
review the refreshed preview before saving again.

## Map and navigator

Open the map with `Shift + M`, the in-game menu's **Map** page, or **Open navigator map** in
Quick Access. The map, minimap and navigator also work on foot without a bus, following you.

Buttons on the map show your position, zoom, switch the AI bus and bus-stop markers, and
search streets: type a name and pick a result to centre the map on that street.

The minimap has these options under **Options → Interface → Map**. The defaults keep its
usual look:

| Option | What it does | `[navigator]` key | Default |
| --- | --- | --- | --- |
| **Minimap background blur** | Blurs the picture behind the minimap. Off, the picture shows through as the interface opacity lets it, so a mirror behind stays readable | `blur` | on |
| **Buildings on the minimap** | Shows the buildings on the minimap | `buildings` | on |
| **More road ahead** | Places your bus lower on the minimap, so more of the road ahead shows | `ahead` | off |

### Side mirrors on screen

**Side mirrors on screen** (**Options → Interface → Map**, off by default) shows your bus's
outside mirrors at the sides of the screen, wherever you look. The **Side mirrors** button in
Quick Access switches the left and right mirror separately and sets their **Opacity**, **Size**
and **Height on screen**.

Right-click on the map for:

| Action | What it does |
| --- | --- |
| **Set waypoint** / **Clear waypoint** | The navigator guides you to the point |
| **Teleport here** | Moves your bus to the nearest street within 300 m |
| **Move free camera** | Puts the free camera there |
| **Take over bus** | On an AI bus: you drive it, from any distance, and continue its trip. Your previous bus is handed to the AI |

In a LAN session only the host can teleport, and buses cannot be taken over by clients.

Hover over a bus to see its tour, trip, status (early, on time or late), registration,
passenger count, next stop and speed. Hover over a stop to see its next three services with
their timetable and expected times.

## Photography mode

Open **Photography mode** from the in-game menu (`Esc`). In single player the simulation is
paused; in multiplayer the world keeps running, so park safely first. Time and weather changes
are only for your picture: they leave your timetable, vehicles and passengers unchanged.

| Key or mouse | Action |
| --- | --- |
| right mouse button + drag | look around |
| `W` `A` `S` `D` | move |
| `Q` / `E` | down / up |
| `Z` / `C` | roll the camera |
| `X` | level the camera |
| `Shift` / `Ctrl` | faster / slower |
| mouse wheel | zoom |
| `Ctrl` + click | focus on that point |
| `Enter` or `F12` | take the photo |
| `R` | reset the camera |
| `H` | hide the controls |
| `Esc` | exit |

The panels offer:

- **Camera** and **Lens**: field of view and **Focal length (35 mm equivalent)**, **Aperture**,
  **Focus distance**, **Depth of field**, camera roll and movement speed, and three
  **Positions** to save and restore a camera position during the session.
- **Time & weather**: time of day, **Weather preset**, **Visibility** and **Cloud cover**.
  **Street lights**, **Other vehicles' lights** and **Your bus's lights** can each be **Auto**
  (following the photo's time of day), **On** or **Off**.
- **Image** and **Colour**: exposure, **Brightness**, **Contrast**, **Saturation**, **White
  balance**, **Tint**, **Vignette**, and a **Filter** (**Monochrome**, **Warm**, **Cool**,
  **Vintage**).
- **Composition**: a **Composition guide** (**Rule of thirds**, **Golden ratio**), **Photo
  aspect ratio**, **Hide your driver**, and **Traffic visibility** (**Hide normal traffic
  (keep buses)** or **Hide all traffic, including buses**).

Photos and screenshots are saved as PNG files. On Windows, open **Pictures** in
File Explorer and look for the **neoOMSI** folder. The game creates this folder
on your first capture, even if Pictures is in OneDrive or on another drive.
Older screenshots stay in their original location.

On other platforms, photos are saved in the `Screenshots` folder inside your content folder.

Leaving photography mode restores the scene.
