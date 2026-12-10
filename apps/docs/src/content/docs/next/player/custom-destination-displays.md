---
title: Custom destination displays
description: Set up destination lettering, scrolling text, artwork and faults on a bus, and save the design for your next drive.
---

You can design the electronic destination signs fitted to your bus in single player and multiplayer. Supported buses include digital variants of the Digibus Mirage, MB C2 EN BVG, Citaro Facelift UK and MAN NL/NG. On edited V3D Enviro200 MMCs with a choice of EJ or Krüger equipment, the editor follows the fitted sign. The MB O305 with roller blinds uses its normal blind controls.

On the Mirage 850 and 920, the large side and rear signs repeat the front design. The small side and rear signs share the same layout, so changing one changes both. If a Mirage SPDisplays variant reports an unsupported sign, check that its required Studio Polygon Renown display scripts are installed.

## Set up your first display

1. Take control of a bus. Press **Alt** to open the quick-access menu and select **Custom destination display**. You can also open the editor from **Pause menu > Vehicle > Display > Custom destination display**.
2. Choose the front **Display output**. Under **Content**, enter the destination, for example `Wotton High Road`, and optional supporting text such as `via Bus Station`. Under **Route Number**, enter `402`. You can pick a separate number font and place the number on the left or right.
3. Leave **Link all outputs** on to use the same pages around the bus. Switch it off to give the side or rear its own wording. The editor keeps the individual drafts when you link the outputs again.
4. Select **Apply to bus** and switch on the bus electrics. To return to the vehicle's own sign, open **Animation > Normal bus display > Restore**.

Some buses draw their native sign directly into a texture. You may see lettering on the windscreen display while the editor opens with empty text fields. Enter the lettering yourself or load a saved preset. **Esc** cancels the edit. To keep a design for another drive, export it before applying it.

**Reset** sits beside **Apply to bus** on every tab. Click it once to reset the current page's draft. Double-click it to restore the bus's native display. The **Display output**, **Page** and **Link all outputs** controls are on the editing tabs. Both preset tabs work with the whole design.

## Add a line below the rear number

1. Under **Content**, select **Display output > Small rear atlas** and turn off **Link all outputs**. If a logo fills the sign, remove it under **Images & fonts** first.
2. Set **Rear layout** to **Number + supporting text**. Enter **Supporting text** such as `via Central Station` and choose its font and alignment.
3. Under **Route Number**, enter the number and choose its font. It stays fixed in roughly the top two thirds of the sign.
4. Under **Animation**, adjust the scrolling speed and direction for the lower line. Choose **Overflowing lines** to keep short messages still, or **Stationary** to stop scrolling. Flipdots always keep the text still.

Check the preview before choosing **Apply to bus**. A short sign may need a smaller font. Leave the supporting text empty to use the full height for the number, or switch back to **Number only** to keep the text for later.

## Scrolling text and alternating pages

Open **Animation**, set **Text scrolling** to **Scroll left** or **Scroll right**, then choose **Scroll lines**. The route number stays in place.

- Choose **Overflowing lines** to scroll each line only when its text and attached images are too wide to fit.
- Choose **Destination only** or **Supporting text only** to scroll one line even when it fits. The other line stays still.
- Choose **Both lines** to scroll both lines even when they fit.

### Scroll a rail icon with the text

1. Under **Content**, enter a destination and add `via Central Station` as the supporting text.
2. Under **Images & fonts**, select an empty **Image slot**, import the rail icon and set **Image placement** to **After supporting text**.
3. Under **Animation**, choose **Scroll left** and **Supporting text only**. The station name and icon now move together below the fixed destination.

You can put each image before or after either line. It keeps its proportions and automatically fits the lettering height. If you clear the line, the attached image disappears until you enter text again. Choose **Fixed position** to return the image to its previous position and size, then drag it as usual.

### Animation controls

| Control | What it changes |
| --- | --- |
| Scroll speed | Movement in reference pixels per second, from 8 to 1,024. |
| Scroll repeat | **Continuous** repeats the line with a gap. **Finish line, pause and reset** lets the last character leave, waits, then starts again at the original position. **Finish line before looping** brings the line back from the opposite edge as soon as the last character leaves. |
| Pause before scrolling | Holds the line for 0 to 10 seconds before it moves. **Finish line, pause and reset** also uses this pause before resetting. **Finish line before looping** disables the pause control. |
| Scrolling gap | Sets the gap between copies in **Continuous**, from 8 to 1,024 reference pixels. The other repeat modes disable this control. |
| Page duration | Sets how long a page stays up, from 1 to 120 seconds. This control becomes available when the selected output has more than one page. |

Use **Add page** on the Content or Route Number tab to alternate messages. Select the page before changing its wording, artwork or timing. You can reorder pages and keep up to 16 per output. Allow enough time for a long line to finish before the next page appears.

### Flipdot signs

On a flipdot sign the text stays still. Applying a design or switching pages can trigger the fitted sign's redraw sweep. Split a long destination or via line across timed pages. Hover over a disabled scrolling control to see why it is unavailable.

You can load the same scrolling preset on a flipdot and an LED bus. On the flipdot, a notification explains that the text stays still, and the same warning appears beneath the editor preview alongside the font warnings. The preset keeps its scrolling settings for the LED bus.

## Fonts and artwork

**Fonts.** Choose the destination and supporting-text fonts under **Content**, and the number font under **Route Number**. **Automatic fit** lets the game choose a face for the space available. To add a font, put the `.ttf` file directly in your OMSI 2 `Fonts` folder, or install an OMSI `.oft` with its companion bitmap files. Then choose **Images & fonts > Rescan installed fonts**. TrueType files can be up to 16 MiB. Type part of a font name to search, or use **Previous page** and **Next page** to browse 15 choices at a time. Fonts are alphabetical, with each TrueType face’s sizes listed from smallest to largest. Selecting a font returns you to the preview.

On a two-line sign, the destination and supporting text can use different font heights. If the editor warns that a face is too tall, try a shorter face for that row and check the preview on the selected output. For a wide route number, choose a narrower face. For long destination lettering, try scrolling on an LED sign or split the text across pages on a flipdot. A missing-glyph warning means the font lacks a character in your text.

Under **Content**, **Destination alignment** and **Supporting text alignment** each cycle through **Left**, **Centre** and **Right**. For a centred destination above a right-aligned via line, set the first to **Centre** and the second to **Right**. Alignment applies while the line is stationary. Older presets open with their previous alignment on both lines.

**Artwork.** A full-size display supports up to three images per page. Under **Images & fonts**, choose an **Image slot** and import a PNG, JPEG, GIF or single 2D DDS. Each side must be between 1 and 1,024 pixels, and the file can be up to 8 MiB. For a logo, a transparent PNG makes it easy to leave the text around it visible. Drag the selected image in the preview to move it and drag the corner to resize it. Choose an empty slot to add the next image. Higher-numbered slots draw on top. **Reset to centre** restores the selected image's position and size.

For a logo in place of a small rear or side route number, select that number-only output, turn off **Link all outputs**, and import one image. Removing the image brings the route number back. Signs that share one physical output repeat the same design.

**Animated GIFs** start playing in the preview as soon as you import them. Each GIF loops at its own speed, even with text scrolling off. On a sign with several pages, the animation starts again each time its page appears. Flipdots show the first frame and keep the animation in the preset for other displays. For best results, resize large GIFs to the sign's resolution before importing. Each GIF can have up to 512 frames and use up to 64 MiB when decoded.

The sign uses the image as a mask. **Colour brightness + opacity** lights dots according to brightness and transparency. Choose **Red**, **Green** or **Blue** to use that channel with opacity, or **Alpha mask** to use transparency alone. Choose the lit colour under **Appearance**. A fully opaque JPEG in Alpha mask mode lights the whole image rectangle.

## Colour, inversion and faults

Select an output, then open **Appearance**. Set **Screen colour** with a hex value such as `#FFB000`. The route number, destination, supporting text and artwork can each have their own colour. Clear a section colour to inherit the screen colour. Clear the screen colour to use the bus material. These settings belong to the selected output even when its text is linked. Glass and display materials can change how the result looks on the bus.

**Invert display** lights the background and leaves the lettering dark. With the default artwork channel, a transparent logo appears as dark dots too. Its transparent areas show the sign underneath, and partially transparent edges give a softer outline. **Display fault** defaults to **Follow electrical damage** on buses that report an electrical failure. To stage a specific fault, choose **Dead pixels**, **Dead area** or **Dead horizontal line**. **Always healthy** removes the simulated fault for that screen. The screen still needs power.

## Save and load presets

### What comes with a preset?

**Logos and GIFs travel with the sign.** If you make a `Not in Service` sign with a Stagecoach logo, you can send another driver just the exported JSON file. It contains a copy of the picture, so they can see the logo even if they have never had the original image on their computer. This works for both single and route presets.

**Fonts usually come with the bus.** A preset saves the names of the fonts you chose. If you're both using the same bus, you'll often have the same fonts already. If a font is missing, neoOMSI tries to find a suitable replacement. The lettering may look different or take up more space.

If you see a font warning under the preview, check that you installed the fonts supplied with the bus or preset. Choose **Images & fonts > Rescan installed fonts**, then load the preset again. You can also choose **Automatic fit** or pick another font and check the result before applying it.

### Make and save an individual preset

1. Take control of a supported bus. Press **Alt** and choose **Custom destination display**.
2. For a route 99 sign, select the front **Display output**. In **Content**, enter `Adstow Bay` as the destination lettering. In **Route Number**, enter `99`. Check the preview and adjust the lettering, colours or artwork.
3. Under **Single presets**, choose **Export single preset**, enter `99 Adstow Bay` and confirm. This saves every screen and page together in `99 Adstow Bay.json`. Choose **Apply to bus** to show the design on your current bus.
4. To use it on any route, open **Single presets > Load single preset**, pick **99 Adstow Bay**, check the preview and choose **Apply to bus**.

On Windows, paste `%AppData%\neoOMSI\storage\destination-displays\single` into the File Explorer address bar to find the JSON. You can send this file to another driver. The picker also finds older named presets in the parent folder. For other platforms and custom fonts, see [Share one named design](/next/creators/destination-display-presets/#share-one-named-design).

Try the [downloadable route 99 and Not in Service designs, plus a Bowdenham V5 route 402 map preset](/next/creators/destination-display-presets/#try-the-example-presets).

### Save and load designs by route

1. Open **Route presets > Choose route or draft** and select the timetable trip or HOF destination. Edit the design, then return to **Route presets**.
2. Choose **Preset compatibility** and select **Export as route preset**. Each export updates that route and compatibility setting in the map's `display-presets.json`. Export each direction separately.
3. To edit a saved design, select its route and choose **Load route preset**. It opens in the preview. **Copy route draft** gives you a second design for the same route, useful when a different sign needs different wording. **Discard draft** clears the working copy. Previously exported presets stay available.

**During a drive**, switch on the electrics and select the service. **Auto-load custom display presets** is on by default. When you switch to a service with no matching preset, an automatically applied design gives way to the native sign. To load a matching design yourself, choose **Pause menu > Vehicle > Display > Load map custom display preset**.

**Which preset loads?** A matching timetable trip takes priority over a HOF destination. For the same trip or destination, the order is **This bus folder and display system**, **This bus folder**, **This display system**, then **All compatible displays**. For example, export a Mirage design with **This bus folder**. On the Mirage flipdot, export a second design for the same trip with **This bus folder and display system**. The Mirage LED gets the folder design. The Mirage flipdot gets its own design. Either can be saved first.

The game checks both your local presets and the map's presets. If two matches are equally specific, automatic loading and the route editor prefer your local copy. The pause menu's manual command prefers the map's copy on a tie.

With **Auto-load custom display presets** on, scheduled traffic on your map also uses matching local or map-bundled timetable presets. When a bus changes trips, it switches to the next trip's design or returns to its native sign. This also works for traffic you see in multiplayer. Presets offered through **Load MP preset** are for drivers to choose manually.

To share a named design or publish a map with several route presets, see [Distribute destination display presets](/next/creators/destination-display-presets/).

Open the folder for your platform, then open your map's folder to find `display-presets.json`.

| Platform | Local route preset folder |
| --- | --- |
| Windows | Paste `%AppData%\neoOMSI\storage\destination-displays\maps` into the File Explorer address bar. `%AppData%` normally opens `C:\Users\<username>\AppData\Roaming`. |
| macOS | In Finder, press **Shift+Command+G** and paste `~/Library/Application Support/neoOMSI/storage/destination-displays/maps`. |
| Linux | Open `~/.local/share/neoOMSI/storage/destination-displays/maps`. If you set `XDG_DATA_HOME`, use `$XDG_DATA_HOME/neoOMSI/storage/destination-displays/maps`. |


### Use a server preset

1. In a multiplayer session, open **Route presets > Choose route or draft** and select the timetable trip or HOF destination you want.
2. Choose **Load MP preset** to preview the server's design for that selection. If the server has no compatible preset for it, your current draft stays in place.
3. Check the preview and choose **Apply to bus** when you're happy with it. Other players with the bus installed can now see the sign. You can also press **Esc** to leave the sign everyone sees as it was.

Server presets are optional and load only when you choose one. You can still use your own designs. To offer a bundle yourself, see [Hosting from the game](/next/player/multiplayer/#hosting-from-the-game) or [Share route display presets](/next/server/#share-route-display-presets).

## Passenger boarding

### Driving with a HOF

Set the line and destination on the cab controller as usual. If you select **402 Wotton High Road**, passengers can board for the 402 even if the custom sign shows a personal message, a different destination or just a logo. Single and route presets change what people see on the sign. The controller keeps the service you selected, including when a preset loads automatically. If the controller is set to out of service, changing the lettering cannot open boarding.

### Driving without a HOF

A **route preset** uses its selected timetable trip for boarding, even if the design contains only artwork. On duty, choose the direction you are driving.

For a **single preset**, put the route number and destination together on one front page. On duty, the game checks your current trip first. On Bowdenham V5, `421` and `Apsley Bus Station` select the regular 421 when you drive that duty and the Sunday variant when you drive the Sunday duty.

In free drive, or if the lettering differs from your duty, the game checks the whole map timetable. One match selects that service. On Bowdenham V5, `402` and `Wotton High Road` select trip `402 AS-WHR`.

If nothing matches and you have an active duty, passengers board for the trip you're driving. For example, you can show a personal message while driving the 402 and still pick up passengers for Wotton High Road. In free drive, a missing match gives you a boarding warning. If the map search finds several matches, choose the intended variant under **Route presets** when prompted. Keep the electrics on for boarding on buses with display power controls.

If the editor reports an unsupported display, note the exact bus variant and fitted sign, then use the discovery report path shown in the message. Include it when reporting the issue.
