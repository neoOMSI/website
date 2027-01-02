---
title: "HOF editor"
description: "Build a depot from the timetable, set IBIS codes and stop names, and try destinations on an installed bus."
---

A HOF tells the bus which destinations and stops it can show. The timetable tells it when and where to drive. You can change the text on a sign without changing the timetable.

## Make a depot

Open **Services → HOF editor**. Studio opens the map's `neostudio.hof` if one exists. Choose a starting point.

- **Sync timetable** adds missing stops, destinations and route variants from the [timetable](../timetable/), including your pending edits. **Services → Generate HOF** runs the same action. Check the count of skipped trips if any line, destination or stop names are missing.
- **Open copy…** replaces the current draft with a copy of a vehicle's `.hof`. The original file stays untouched.
- **Import entries…** merges entries from another depot into your current one. Check the new destination and IBIS codes after resolving conflicts.
- **New** starts with a blank depot named after the map.

On **Depot**, set the depot name and service trip. Check global strings against a working HOF for your vehicle. Some buses use **Global 0** for the announcements folder.

## Depot trips and Not in Service

Under **Depot → Service trip**, choose the destination your vehicle uses when it is out of service. For example, the Studio Polygon 400MMC HOF on Bowdenham uses code `1001`, named `000 Not in Service`. Keep the vehicle's existing code and lettering. In a new depot, syncing a timetable with depot trips creates a single **All exit** destination for them.

A trip from Bramley Depot to Park & Ride can still have its own departure, journey time and path in the timetable. Leave the passenger-facing line blank and use `Not in Service` as its destination. **Sync timetable** recognises these depot journeys and older trips with the line `NIS`. It skips them when generating passenger routes. Any depot routes already in the vehicle HOF stay there.

neoOMSI matches scheduled trips by their timetable destinations. It uses the service-trip setting when an AI driver takes a bus back to the depot without a scheduled trip. Check the scheduled destination against the HOF identifier and display strings if a bus shows the wrong sign.

## Set up a direction of a line

Suppose line 42 runs from Station via Market to Harbour.

1. Under **Destinations**, select Harbour or use **+ Add**. Give it a unique numeric code and an identifier matching the timetable destination. Set the text fields your bus uses. **All exit** marks a destination where everyone gets off.
2. In **Bus stops**, check that Station, Market and Harbour each have an entry. Keep identifiers consistent with the announcement pack. Renaming a unique stop updates matching HOF trip references.
3. In **Routes & IBIS**, choose the outbound trip or add one. Set the line to `42`, choose Harbour as the destination and check the IBIS code. A common convention is `4201` for the first direction and `4202` for the return. Follow the convention for your bus.
4. Append Station, Market and Harbour in order. Use **Up** and **Down** to correct the sequence. To refresh a trip after a route change, choose its timetable trip and click **Replace from trip**. This keeps the IBIS code and replaces the name, line, destination and stops.
5. Open **Checks**. Click a warning to jump to a duplicate code, missing reference or incomplete entry. Check both directions.

**Sync timetable** keeps populated routes. When exactly one route for a line and destination has an empty stop list, Studio fills it and keeps the IBIS code. For example, a `400 Park and Ride` placeholder can match `400 Park & Ride` in the timetable. A changed sequence on a populated route counts as a separate variant. Use **Replace from trip** when the old sequence should disappear.

Studio prefers an exact stop identifier. If a vehicle already uses `Bus Station`, Studio can reuse it for both `Bus Station Stop A (Alighting)` and `Bus Station Stand 2`. Check the stop list and announcements if your bus names each platform separately. The final two digits of a generated IBIS code identify the variant. Studio checks numeric duplicates even when one code has leading zeroes and stops when all 99 variants are taken.

## Preview the display

Under **Destinations**, choose **Text** and optionally **Via**. The first number beside each field is the selector number. The second is the zero-based OMSI index. Choose **Via 0** to omit the supporting line. **+ Field for all** adds a column to every entry in the current section.

**Preview on bus…** opens [Custom displays](../displays/) and updates the first preview page for that code. When several lines share a destination, preview from **Routes & IBIS** to choose the exact line. A neoOMSI display preset has its own text and layout. Editing that preset leaves the HOF strings alone.

## Save or export

**Close** leaves your draft pending. **Save all** writes `neostudio.hof` in the map folder. **Discard HOF edits** drops the pending depot changes.

Exports use your current draft, including unsaved edits.

- For one file, choose **Export HOF…**, pick a name and select **Save**. If you select an existing HOF, confirm the replacement to overwrite it. Cancel or choose another name to keep the original.
- For several buses, choose **Vehicle folders…** and select the bus folders. Studio lists any copies it would overwrite. Choose **Replace** to export the whole selection or **Cancel** to leave every folder unchanged.
- If another program has locked the file, close it and retry. The locked original stays intact. If a batch stops partway through, check the number of copies already written.

Load the depot in the bus and test a direction, its announcements and its return.

Studio writes new depots in Windows-1252. **Open copy…** keeps table-style destination and stop lists and recognises UTF-8 and UTF-16LE files with a byte order mark. Studio reads the output back before writing and checks the destinations, display strings, global fields, routes and stops. Keep your source file for its original layout, comments and vehicle-specific extensions. Review newly generated text and via fields on your vehicle before distributing the HOF.
