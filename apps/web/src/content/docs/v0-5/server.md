---
title: "Dedicated server"
description: "Run a headless neoOMSI multiplayer server, configure ports and tunnels, and manage sessions."
---

The dedicated server hosts a multiplayer world without opening a game window or requiring graphics hardware. Download the server package for your operating system from the [neoOMSI download page](https://neoomsi.com/download/).

Use an OMSI 2 installation on the server that contains the maps, vehicles, and scenery you intend to use. The server can share the map and resources that players need to join. Players still need their own copies of required buses. Keep the server and players on the same neoOMSI release.

For playing together without a dedicated server, see [Multiplayer](/docs/v0-5/player/multiplayer/).

## Session invitations and host identity

New invitations look like `NEO-XXXX-XXXX-XXXX-XXXX-X`. They contain a fingerprint of the host's per-session public key and a typo check. Players should copy the full invitation and share it through a trusted channel.

The fingerprint lets clients verify the advertised host identity and the initial welcome, including when a connection uses a tunnel. It does not encrypt or authenticate every later gameplay datagram. Direct-address joins do not include this host identity check.

The server prints its invitation in its log when it starts.

## Running the server

On Windows, extract the downloaded ZIP. On Linux, run the downloaded setup script with `sh <downloaded-file>.sh`. It downloads and verifies the server files from Atlas and saves them to a new `neoOMSI-server` folder. Run the script from the directory where you want that folder created.

From the server folder, start it with the path to the server's OMSI 2 installation:

```sh
# Linux
./start.sh /path/to/OMSI2
```

```powershell
# Windows
start.cmd "C:\path\to\OMSI2"
```

The first run creates `server.toml` beside the server executable. Once the map loads, the console prints the join code, ports, log path, and local admin panel address. Add `--verbose` to the launch command to see detailed logs in the console. On Windows, the log files are under `%APPDATA%\neoOMSI\logs`.

### Using another configuration file

Both start scripts take an optional second argument: the path to a configuration file. Use it to run several servers from one package, each with its own file and port.

```sh
./start.sh /path/to/OMSI2 /path/to/other-server.toml
```

```powershell
start.cmd "C:\path\to\OMSI2" "C:\path\to\other-server.toml"
```

If the file does not exist, the server creates it with the default settings. The scripts run the server executable as `neoomsi --root <OMSI 2 folder> --server <configuration file>`; you can use the same flags if you start the executable yourself.

The folder that contains the configuration file also holds the server icon (see [Server icon](#server-icon)).

### Checking the setup before launch

Run preflight to check the configuration, map, and required bus files without starting a session:

```sh
./neoomsi --root "/path/to/OMSI2" --server server.toml --server-preflight
```

On Windows, run `.\neoomsi.exe --root "C:\path\to\OMSI2" --server server.toml --server-preflight`.

## Configuration (`server.toml`)

`server.toml` is a [TOML](https://toml.io) file with one section per topic, such as `[world]` or `[network]`. Text goes in quotes (`name = "My server"`), switches are `true` or `false`, and lines starting with `#` are comments. The generated file has a comment for every setting. Restart the server after you change it.

For example, a server on another map and port, with a fixed bus list:

```toml
[server]
name = "Grundorf evenings"
allowed_buses = ["Vehicles/MAN_SD200/MAN_SD77.bus", "Vehicles/MAN_NL202/MAN_NL202.bus"]
required_buses = "ailist"

[network]
port = 27016
web_port = 27026

[world]
map = "maps/Grundorf/global.cfg"
time = "18:30"
```

A setting that is missing or empty uses its default. A value of the wrong type also uses the default, and the log names the setting; so does a setting the server does not know, for example a misspelt key. Numbers outside the allowed range are clamped to the nearest allowed value.

### Upgrading from `server.cfg`

Earlier releases used a `server.cfg` file with `key = value` lines. On the first start with a `server.toml` path (the start scripts' default), a `server.cfg` in the same folder is taken over into a new `server.toml` with the same values; passing the old `server.cfg` path itself works the same way. The old file is not read again after that and can be deleted. The converted file has no comments; for a freshly commented one, delete both files and start the server again.

These settings changed their names:

| `server.cfg` | `server.toml` |
| --- | --- |
| `time_speed` | `speed` in `[clock]` |
| `metar_sync` | `sync` in `[metar]` |
| `metar_station` | `station` in `[metar]` |
| `voice` | `enabled` in `[voice]` |
| `voice_range` | `range` in `[voice]` |

Existing `vehicles` settings are read as `allowed_buses` if the new setting is absent.

### `[server]`: server list and players

| Setting | Default | Purpose |
| --- | --- | --- |
| `name` | `"neoOMSI server"` | Name shown to players in the server status and when they join. |
| `motd` | `"Welcome! Drive safely."` | Message of the day, shown with the name. |
| `max_players` | `16` | Player limit advertised in the server status, from `1` to `64`. The session itself accepts up to 32 connected players. |
| `join_password` | `""` | Password players enter when joining. Leave empty for public joins. |
| `admin_password` | `""` | Password for in-game administration and the local gateway's `POST /admin` endpoint. |
| `allowed_buses` | `[]` | Bus files the server can represent directly. An empty list allows every bus installed on the server. A bus outside the list uses a stand-in. |
| `required_buses` | `"ailist"` for new configs | Bus files the server and players must have. Use the map's AI list with `"ailist"`, skip the check with `"none"`, or give a list such as `["Vehicles/MAN_SD200/MAN_SD77.bus"]`. Existing configs without this setting skip the check. |
| `share_positions` | `false` | Allow `GET /players` to show names, buses, lines, and positions. |
| `display_presets_folder` | `""` | Folder containing route display presets for each map. Leave empty if you do not want to offer a bundle. See [Share route display presets](#share-route-display-presets). |

### Share route display presets

Drivers can see each other's applied destination displays on supported buses even if you leave this setting empty. To offer presets for the map you host, use the display editor to [export that map's routes into a bundle](/docs/v0-5/creators/destination-display-presets/#build-a-map-bundle).

1. In the existing `[server]` section of `server.toml`, set `display_presets_folder = "display-presets"`.
2. Beside `server.toml`, place the exported file at `display-presets/<map folder>/display-presets.json`. Replace `<map folder>` with the name of the folder containing the active map's `global.cfg`. Create the folders if needed.
3. Run the [server preflight](#checking-the-setup-before-launch) to check that the configured map's bundle exists and can be read. Restart the server after adding or replacing the bundle. If you switch maps, supply a bundle for the new map or clear the setting.

For example, if your server runs `maps/Bowdenham V5/global.cfg`, the [Bowdenham V5 example bundle](/docs/v0-5/creators/destination-display-presets/#try-the-example-presets) goes at `display-presets/Bowdenham V5/display-presets.json`.

Players receive the active map's bundle through the encrypted multiplayer map transfer. To try it, select a matching route under **Route presets** and choose **Load MP preset**. The preview is private until the driver chooses **Apply to bus**.

**What to put on the server.** The preset folder only needs the exported JSON for each map. It contains the original images and animated GIFs. Fonts are referenced by name, so placing font files in this folder will not install them for players. List any required bus or font pack in your setup instructions. You can also [supply redistributable fonts separately](/docs/v0-5/creators/destination-display-presets/#artwork-and-fonts).

**What other players see.** The driver's game uses locally installed fonts when loading a preset. If it chooses a replacement, everyone sees that replacement once the driver applies the sign. The live display transfer includes the shapes of the characters used, the processed artwork and GIF timings. Viewers need no separate font or image download.

**Size limits.** The server accepts up to 512 rules, 32 MiB of JSON and 128 MiB of decoded artwork per map bundle. Each applied sign has its own limits of 32 MiB for the transfer and 64 MiB for decoded artwork across all its images and GIF frames. If a sign previews correctly but the driver gets a sharing warning in chat, try a smaller image or fewer GIF frames and export the bundle again.

The server bundle is an optional library for drivers. For custom signs on scheduled traffic, clients with **Auto-load custom display presets** enabled use the timetable presets installed locally or supplied alongside the map's `global.cfg`. See [Build a map bundle](/docs/v0-5/creators/destination-display-presets/#build-a-map-bundle).

### `[network]`: ports and tunnel

| Setting | Default | Purpose |
| --- | --- | --- |
| `port` | `27015` | UDP port for game traffic; TCP on the same number for map downloads. |
| `web_port` | `27025` | TCP port for the status and WebSocket gateway. |
| `admin_port` | `27035` | TCP port for the local admin panel. Set to `0` to disable it. |
| `tunnel` | `true` | Start a temporary Cloudflare quick tunnel for the gateway. |

### `[world]`: map, traffic, and passengers

| Setting | Default | Purpose |
| --- | --- | --- |
| `map` | `"maps/Berlin-Spandau/global.cfg"` | Map path relative to the OMSI 2 folder. |
| `date` | `""` | Start date as `"YYYY-MM-DD"`. Leave empty for the default date. |
| `time` | `"08:00"` | Time of day at start, as `"HH:MM"`. |
| `weather` | `""` | A preset, an OMSI 2 weather file such as `"Weather/Bodennebel.owt"`, or `"cycle"` to cycle through allowed weather. Empty uses the map's default. Use `weather list` to see the available presets. |
| `traffic` | `30` | Random traffic level, `0` to `200`. |
| `timetable` | `true` | Enable scheduled AI buses. |
| `passengers` | `true` | Enable waiting and onboard passengers. |
| `radius` | `0` | How many map tiles around the map's first entry point stay loaded. `0` loads all tiles. |

### `[passengers]` and `[ai]`

| Section | Setting | Default | Purpose |
| --- | --- | --- | --- |
| `[passengers]` | `density` | `1.0` | Multiplier for the map's passenger demand, from `0.0` to `3.0`. |
| `[passengers]` | `max_humans` | `200` | Cap on simulated people. |
| `[passengers]` | `models` | `"auto"` | Use Realistic Pax when installed and fall back to installed models. Set `"installed"` or `"realistic"` to select a model source. |
| `[ai]` | `unsched_factor` | `1.0` | Multiplier for unscheduled traffic, from `0.0` to `3.0`. |
| `[ai]` | `max_scheduled` | `0` | Cap on scheduled AI vehicles. `0` is unlimited and `-1` disables them. |
| `[ai]` | `schedule_priority` | `0` | Highest timetable priority number. `0` uses the OMSI setting and `1` to `4` override it. |
| `[ai]` | `max_parked` | `0` | Cap on parked vehicles. `0` is unlimited and `-1` disables them. |

Settings controlled by the host, including passenger density and AI traffic, are read-only for players during the session.

### `[clock]`

| Setting | Default | Purpose |
| --- | --- | --- |
| `speed` | `1.0` | How fast the clock runs: `1` is real time, `2` twice as fast, up to `30`. |
| `real_time` | `false` | Follow the server machine's real date and time. `date` and `time` then apply only at the very first moment, and `speed` and the administrators' clock controls are ignored. |

### `[metar]`: real weather

| Setting | Default | Purpose |
| --- | --- | --- |
| `sync` | `false` | Follow the real weather report (METAR) of an airport. The server downloads the report every ten minutes and sends its values to the players, so they need no METAR sync of their own. `weather` then applies only at the first moment, and administrators cannot change the weather. |
| `station` | `""` | The airport's four-letter ICAO code, for example `"EDDB"`. Empty uses the airport nearest the map. |

### `[voice]`: voice chat

| Setting | Default | Purpose |
| --- | --- | --- |
| `enabled` | `true` | Allow proximity voice chat between players. |
| `range` | `60.0` | How far a voice carries, in metres, `5` to `500`. Closed bus doors muffle it. The dispatch radio reaches everybody. |

The server passes voices on to the players; it does not record them. Voice packets are not encrypted, so anyone who can see the network traffic between players and server could listen in.

### `[update]`: automatic updates

| Setting | Default | Purpose |
| --- | --- | --- |
| `check` | `true` | Check Atlas and report when a newer version is available. |
| `auto` | `false` | Download and stage updates automatically. The `when` setting controls when to install and restart. |
| `channel` | `"auto"` | Release channel: `"auto"` follows the running build's channel (`stable`, `rc`, or `nightly`), or set `"stable"`, `"rc"`, or `"nightly"` explicitly. Automatic updates do not downgrade; explicit channel downgrades require `update now`. |
| `interval_minutes` | `60` | Time between checks in minutes, clamped from `15` to `1440`. |
| `when` | `"empty"` | When to install and restart. `"empty"` waits for players to leave, `"countdown"` warns players before restarting, `"now"` restarts immediately, `"approval"` waits for `update install`, and `"scheduled"` waits for the configured UTC time. |
| `install_at_utc` | `""` | Scheduled update time in UTC, for example `"03:00"`. An invalid or empty time requires approval. |
| `countdown_seconds` | `300` | Warning countdown in seconds in chat before restarting with connected players, clamped from `0` to `3600`. |
| `max_wait_minutes` | `0` | Maximum time in minutes to wait for an empty server before starting the countdown, clamped from `0` to `10080` (`0` waits indefinitely). |
| `restart` | `"self"` | Restart method: `"self"` restarts in place (`exec` on Linux/Unix preserving PID, systemd/Docker supervision, and the `start.sh` log pipe; spawns the updated binary and exits on Windows), while `"exit"` stops cleanly after installing so an external supervisor (systemd, Docker, or Windows service) restarts the updated binary. |

Use **Check** or `update check` to check Atlas on demand, **Install** or `update install` to apply an update using your restart policy, and **Install now** or `update now` to restart as soon as the update is ready. Atlas downloads are checked against their published SHA-256 hashes. Dedicated server builds are published for Windows (x64, ARM64) and Linux (x64, ARM64).

Set `OMSI_NO_UPDATE=1` in the environment to disable update checks. Development builds under `target/` never self-replace.

## Ports and firewall

The server needs three ports:

| Port | Protocol | Used for |
| --- | --- | --- |
| `[network] port` (default `27015`) | UDP | The game session. |
| `[network] port` (default `27015`) | TCP | Map files that joining players download from the host. |
| `[network] web_port` (default `27025`) | TCP | The status page and WebSocket gateway. |

For direct connections, open these ports in the server host's firewall and forward them on the router. If only UDP `port` is open, players can connect but cannot download the map's files directly. Players who joined with an invitation code then retry through the server's tunnel, if one is running; players who joined by address cannot.

Players who join by address from the game's **Multiplayer** page are checked against the gateway first, so `web_port` must be reachable too. The game looks for the gateway at the given port, ten ports above it, and at `27025`, so keep `web_port` at `port` + 10 when you change the ports. Players who join with an invitation code or the tunnel address do not need this.

## Cloudflare quick tunnel

`tunnel = true` in `[network]` starts a temporary Cloudflare quick tunnel and prints its `https://….trycloudflare.com` address in the log. The address changes every time the server starts. Players can join through it without any open ports on the server: the game traffic and the map downloads then go through the gateway. The server also publishes the address so that players who join with the invitation code can fall back to it.

The tunnel needs `cloudflared`. If it is not installed, neoOMSI downloads a fixed release from Cloudflare's GitHub releases the first time it is needed, checks its SHA-256 checksum, and keeps it in the user's neoOMSI data folder under `bin`. Set `tunnel = false` to disable the tunnel.

## Server icon

Place a PNG file named `server-icon.png` in the folder that contains `server.toml`. The gateway serves it at `/icon.png`. Use a 64×64 image; the file must be smaller than 256 KB. The server reads the icon when it starts.

## Web gateway

The gateway on `web_port` answers these requests:

| Request | Answer |
| --- | --- |
| `GET /status` | A JSON object with the name, message of the day, map, player count, player limit, version, time, weather, and allowed buses. |
| `GET /players` | A JSON list of the players with name, bus, line, destination, tour, position, heading, and speed. Only when `share_positions = true`; otherwise `404`. |
| `GET /icon.png` | The server icon, or `404` without one. |
| `/ws` | The WebSocket that players join through, for example over the tunnel. |
| `POST /admin` | Administration commands from the server machine (see below). |

Any other address shows a small status page with the server's name, message, map, and player count.

If you enable `share_positions`, tell players that the gateway can expose their names, buses, lines, and positions to anyone who can reach it.

## Administration

The console and local web panel are available on the server machine. Set a strong `admin_password` to enable in-game administration or `POST /admin`.

### Local web panel and console

On the server machine, open [http://127.0.0.1:27035](http://127.0.0.1:27035), or the address printed at startup. The local panel shows the session time, weather, players, buses, liveries, HOF files, and recent logs. Use the panel to change the time or weather, kick a player, teleport a driven bus to a map starting point or another player, and manage updates. Type `help` in the server console for the same commands. Keep the admin port local.

### Changing files during maintenance

Choose **Start maintenance** or run `maintenance on` before changing the configuration, map, or mods. This disconnects players and blocks new joins. When your changes are ready, choose **End maintenance and reload** or run `maintenance off`. The server checks the edited configuration and required files, then restarts and reopens. If validation fails, check the log, fix the problem, and try ending maintenance again.

### Realistic Pax

Use **Download** to install the pack from Atlas, **Update** to check for a newer pack, **Verify** to check the local files, or **Repair** to reinstall a damaged pack. The panel shows the result beside the buttons. The same commands are available in the console as `pax download`, `pax update`, `pax verify`, and `pax repair`.

Start maintenance before replacing an installed pack, then end maintenance to reload the server. For packs downloaded by the server, verification checks the saved file hashes. For older packs without saved hashes, it checks the pack metadata and looks for passenger models. During a session, the server shares referenced passenger assets. Clients with matching files use their local copies.

### In the game

A player types `/admin <password>` in the chat. On success, the **Administration** entry appears in that player's game menu (`Esc`). The password is not sent over the network; the game answers a one-time challenge instead. After five wrong passwords within two minutes, the server refuses new attempts for a while. Administrator rights end when the player leaves.

From **Administration**, an administrator can:

- **Go to** a player, **Bring** a player here, or **Bring everyone here**.
- **Repair** a player's vehicle or set it upright, and **Repair**, **Refuel**, or **Wash all vehicles**.
- **Kick** a player, or **Ban** a player for the rest of the session.
- Mute or unmute a player's microphone, and turn **Voice chat** on or off for everybody.
- Set the clock to morning, noon, evening, or night, move it an hour later or earlier, and change the **Time speed** (1×, 2×, 4×, 8×, 15×, or 30×). Not available with `real_time = true`.
- Switch to the **Next weather**. Not available with `[metar] sync = true`.

### From the server machine (`POST /admin`)

Tools running on the same machine as the server, such as a script or a dispatch web page, can send administration commands without joining. Send a `POST` request to `/admin` on `web_port` with the admin password in the `X-Admin-Password` header and one command per line in the body (up to ten lines):

```sh
curl -X POST http://127.0.0.1:27025/admin \
  -H "X-Admin-Password: your-password" \
  --data-binary 'say Server restart in 10 minutes'
```

Commands include `say <text>`, `kick <id>`, `ban <id>`, `clock <seconds of the day>`, `speed <factor>`, `weather next`, and the update commands `update status`, `update check`, `update install`, `update now`, and `update cancel`. With `share_positions = true`, `GET /players` lists the player IDs. `POST /admin` returns `202 Accepted`. Look in the server log for the result of `update status` or `update check`.

For example, to check for or install an update from the server machine:

```sh
curl -X POST http://127.0.0.1:27025/admin \
  -H "X-Admin-Password: your-password" \
  --data-binary 'update install'
```

This door only accepts connections from the server machine itself. Requests that arrive through the quick tunnel are refused, even with the right password. Requests through other proxies are only recognised by their forwarding headers (`X-Forwarded-For`, `Forwarded`, `X-Real-IP`), so a proxy that does not add them looks like a local request. If you run a reverse proxy on the same machine, do not forward `/admin` through it. Five wrong passwords within two minutes close the door for a while.

## Building the server package

The provided packages already include the server executable and startup scripts. Engine contributors can build a Linux package with `scripts/build-server.sh`; the source repository is not required to run a downloaded server package.
