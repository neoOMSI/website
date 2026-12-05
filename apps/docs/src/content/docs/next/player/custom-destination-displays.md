---
title: Custom destination displays
description: Set up destination lettering, scrolling text, artwork and faults on a bus, and save the design for your next drive.
---

In single player, you can design the front, side and rear signs on a supported bus. The editor uses the screens fitted to the vehicle. A small rear sign may have room for just the number. Roller blinds and multiplayer displays are outside the scope of the 0.4.0 editor.

## Set up your first display

1. Take control of a bus in single player. Press **Alt** to open the quick-access menu and select **Custom destination display**. You can also open the editor from **Pause menu > Vehicle > Display > Custom destination display**.
2. Choose the front **Display output**. Under **Content**, enter the destination, for example `Wotton High Road`, and optional supporting text such as `via Bus Station`. Under **Route Number**, enter `402`. You can pick a separate number font and place the number on the left or right.
3. Leave **Link all outputs** on to use the same pages around the bus. Switch it off to give the side or rear its own wording. The editor keeps the individual drafts when you link the outputs again.
4. Select **Apply** and switch on the bus electrics. To give control back to the vehicle's own scripts, open the editor and choose **Presets and tools > Normal bus display > Restore**.

Some buses draw their native sign directly into a texture. You may see lettering on the windscreen display while the editor opens with empty text fields. Enter the lettering yourself or load a saved preset. **Esc** cancels the edit. **Apply** puts the design on the bus. To keep it for another drive, save a preset.

## Scrolling text and alternating pages

For a fixed number with a sliding destination or via line, open **Animation**, set **Text scrolling** to **Scroll left** or **Scroll right**, and check the preview. With **Scroll only overflowing text** on, a short destination stays still while a longer supporting line moves. Turn it off if you want short lines to move as well. The route number stays in place.

| Control | What it changes |
| --- | --- |
| Scroll speed | Movement in reference pixels per second, from 8 to 1,024. |
| Pause before scrolling | How long the line holds before moving, from 0 to 10 seconds. |
| Scrolling gap | Space between the end of the text and its next copy, from 8 to 512 reference pixels. |
| Page duration | How long a page remains on a multi-page sign, from 1 to 120 seconds. |

Use **Add page** on the Content or Route Number tab to alternate messages. Select the page before changing its wording, artwork or timing. You can reorder pages and keep up to 16 per output. Allow enough time for a long line to finish before the next page appears.

## Fonts and artwork

**Fonts.** Choose the destination and supporting-text fonts under **Content**, and the number font under **Route Number**. **Automatic fit** lets the game choose a face for the space available. To add a font, put the `.ttf` file directly in your OMSI 2 `Fonts` folder, or install an OMSI `.oft` with its companion bitmap files. Then choose **Images & fonts > Rescan installed fonts**. TrueType files can be up to 16 MiB. Pick the filename and pixel height in the font list.

A second line leaves less height for each row. If the editor warns that a face is too tall, choose a smaller size or remove the supporting line. For a wide route number, choose a narrower face. Scrolling helps with long destination lettering. A missing-glyph warning means the font lacks a character in your text.

**Artwork.** Under **Images & fonts**, import a PNG, JPEG or single 2D DDS onto the selected page. Each side must be between 1 and 1,024 pixels, and the file can be up to 8 MiB. For a logo, a transparent PNG makes it easy to leave the text around it visible. Drag the image in the preview to move it and drag the corner to resize it. Its proportions stay the same. **Reset to centre** restores its position and size.

The sign uses the image as a mask. **Colour brightness + opacity** lights dots according to brightness and transparency. Choose **Red**, **Green** or **Blue** to use that channel with opacity, or **Alpha mask** to use transparency alone. Choose the lit colour under **Appearance**. A fully opaque JPEG in Alpha mask mode lights the whole image rectangle. Number-only screens have no artwork controls.

## Colour, inversion and faults

Select an output, then open **Appearance**. Set **Screen colour** with a hex value such as `#FFB000`. The route number, destination, supporting text and artwork can each have their own colour. Clear a section colour to inherit the screen colour. Clear the screen colour to use the bus material. These settings belong to the selected output even when its text is linked. Glass and display materials can change how the result looks on the bus.

**Invert display** lights the background and leaves the lettering dark. **Display fault** defaults to **Follow electrical damage** on buses that report an electrical failure. To stage a specific fault, choose **Dead pixels**, **Dead area** or **Dead horizontal line**. **Always healthy** removes the simulated fault for that screen. The screen still needs power.

## Save and load presets

### Make and save an individual preset

1. Take control of a supported bus in single player. Press **Alt** and choose **Custom destination display**.
2. For a route 99 sign, select the front **Display output**. In **Content**, enter `Adstow Bay` as the destination lettering. In **Route Number**, enter `99`. Check the preview and adjust the lettering, colours or artwork.
3. Under **Presets and tools**, choose **Save preset**, type `99 Adstow Bay` and save. The game adds the extension and writes **99 Adstow Bay.json**. Choose **Apply** to show the design on your current bus.
4. To use it on another drive, open **Presets and tools > Load preset**, pick **99 Adstow Bay**, check the preview and choose **Apply**.

On Windows, paste `%AppData%\neoOMSI\storage\destination-displays` into the File Explorer address bar to find the JSON. You can send this one file to another driver. See [Share one named design](/next/creators/destination-display-presets/#share-one-named-design) for macOS and Linux paths, custom fonts and installation instructions.

Try the [downloadable route 99 and Not in Service designs, plus a Bowdenham V5 route 402 map preset](/next/creators/destination-display-presets/#try-the-example-presets).

### Save and load designs by route

- **Recall a design by route.** Select a timetable route or HOF destination under **Route slots > Choose a route or draft slot**. Edit the design and choose **Save for this route** under **Presets and tools**. For several routes, edit each slot and choose **Save all route slots** before closing the editor.
- **Load during a drive.** With a route or destination selected, choose **Pause menu > Vehicle > Display > Load map custom display preset**. The game checks the map bundle first, then your locally saved rules. If you load it with the electrics off, switch them on to see the sign.
- **Load automatically.** **Auto-load custom display presets** in the same menu is on by default. A powered bus picks a matching design as the service changes. A manual design stays on its current selection when you turn auto-load on. With auto-load on, switching to a route with no matching preset restores the native display.

To share a named design or publish a map with several route presets, see [Distribute destination display presets](/next/creators/destination-display-presets/).

Open the folder for your platform, then open your map's folder to find `display-presets.json`.

| Platform | Local route preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays\maps` into the File Explorer address bar. `%AppData%` normally opens `C:\Users\<username>\AppData\Roaming`. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays/maps`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays/maps`. If you set `XDG_DATA_HOME`, use `$XDG_DATA_HOME/neoOMSI/storage/destination-displays/maps`. |


## Driving without a HOF

Take a timetable duty. On at least one **front** page, set the **Route Number** to the duty's line and **Destination lettering** to its terminus. For a 402 duty to Wotton High Road, enter `402` and `Wotton High Road` on the same page. Apply the design and power the sign. With no HOF loaded, that match lets waiting passengers recognise the scheduled service. A logo, supporting text or a saved preset name alone cannot identify it. Switching off the electrics closes boarding through this mechanism while riders already aboard keep their trip.

If a HOF is loaded, the vehicle's operational destination still governs boarding. Set the controller as usual. Buses that read stop lists or announcements from the HOF still need that file for those functions.

If the editor reports an unsupported display, note the exact bus variant and fitted sign, then use the discovery report path shown in the message. Include it when reporting the issue.
