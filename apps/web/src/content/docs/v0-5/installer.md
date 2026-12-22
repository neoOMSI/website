---
title: Installer guide
description: Install, update, repair, or uninstall neoOMSI and find the installer log on Windows, macOS, and Linux.
---

Check the [system requirements](/docs/v0-5/player/system-requirements/) and make sure you have OMSI 2 installed. neoOMSI uses its maps, buses and other assets. These steps apply to installer **1.1.0** and later.

## Fresh install

1. Go to [Download neoOMSI](https://neoomsi.com/download/#installer-downloads) and choose the installer for your operating system and processor.
2. Open the installer for your platform.
   - On **Windows**, extract the download if it’s a ZIP, then run `neoOMSI-Installer.exe`.
   - On **macOS**, extract the ZIP and open **neoOMSI Installer.app**.
   - On **Linux**, open a terminal in your download folder. Run `chmod +x ./neoOMSI-Installer`, then `./neoOMSI-Installer`. Use the actual filename if your download has a different name.
3. Choose a **neoOMSI install folder** separate from OMSI 2. Windows defaults to `C:\Program Files\neoOMSI`. Select **Just for me** to use `%LOCALAPPDATA%\neoOMSI` for your Windows account, or **Everyone** to return to the previous folder. On macOS the default is `~/Applications/neoOMSI`. On Linux it’s `$XDG_DATA_HOME/neoOMSI`, usually `~/.local/share/neoOMSI`.
4. Check the **OMSI 2 folder**. If it’s empty or points at the wrong copy, choose **Detect** or **Browse…** and select the folder containing `Omsi.exe`, `maps`, and `Vehicles`.
5. Select a **Release channel**. Choose **Nightly** to install the latest 0.5.0 test build. **Release candidate** is for testing an upcoming release and may be unavailable between releases. **Nightly** is experimental and can contain serious bugs or broken features.
6. Choose any shortcuts and **Include Realistic Pax** if you want the optional passenger pack. Click **Install**, approve Windows permission if prompted, and choose **Launch** when setup finishes.

## Update an existing install

1. Close neoOMSI and open the installer. Check that it points to your existing neoOMSI folder. Use **Browse…** if you installed it somewhere else.
2. Select your release channel and click **Update**. If you already have the latest build on that channel, the installer reports that it’s up to date and skips reinstalling the game files.
3. Check the version shown before you confirm a downgrade. The installer also asks before replacing a build if it can’t tell which version is newer.

You can also check for updates in the game. On Windows, use the installer to update a protected install such as one in Program Files. It can request the permission needed to replace the game files.

## Repair game files

Close neoOMSI. On Windows, open **Settings → Apps → Installed apps → neoOMSI → ⋯ → Modify**, then choose **Repair**. You can also open the full installer on any platform, select the existing game folder, and click **Repair**.

Repair checks the files for the exact installed build and replaces missing or damaged game files. If **Repair** is unavailable or the installer can’t identify the build, open the full installer and use **Update**. Review the selected channel before proceeding.

If Windows doesn’t show **Modify**, run **Update** once in the full installer to refresh the Installed Apps entry. This works even when the game is already current.

## Uninstall

1. Close neoOMSI. Open the installer, select your game folder, and choose **Uninstall**. On Windows you can also open **Settings → Apps → Installed apps → neoOMSI → ⋯ → Uninstall**.
2. Leave **Keep my user data** checked to preserve your settings and saves. Clear it if you want the installer to remove your account’s neoOMSI data folder as well.
3. Confirm **Uninstall** and approve Windows permission if prompted.

Uninstall removes the files managed by the installer. The game folder may remain if it contains other files, such as mods you added yourself. If **Uninstall** is unavailable or the installer asks you to register the files first, run **Update** for that installation, then try again.

On Linux, the default installation can share the user data folder. If the installer reports an overlap, it leaves that data folder in place. Game settings may also be stored separately in `$XDG_CONFIG_HOME/neoOMSI` or `~/.config/neoOMSI`.

## Find the installer log

If the installer shows an error, click **Open log folder**. Look for `installer.log` in the folder for your system.

| System | Log folder |
| --- | --- |
| Windows | `%APPDATA%\neoOMSI` |
| macOS | `~/Library/Application Support/neoOMSI` |
| Linux | `$XDG_DATA_HOME/neoOMSI`, or `~/.local/share/neoOMSI` when unset |

The previous log, if the installer has rotated it, is `installer.previous.log`. For support, send the log that contains the error and include the operation and release channel you selected. Remove any personal information, such as your account name in file paths, before sharing it. If you plan to uninstall and remove user data, copy the log elsewhere first.

For errors that happen while playing, see [game log files](/docs/v0-5/player/troubleshooting/#log-files).
