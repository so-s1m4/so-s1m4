# Night ride

[![A motorcyclist rides past my GitHub activity at sunset](../assets/night-ride.gif)](../assets/night-ride.gif)

The high-rises come from [my public GitHub calendar](https://github.com/so-s1m4). The image uses 120 completed days, ordered from left to right. The first is August 20, 2026. The last is December 17, 2026.

Each day gets five pixels of shoreline. A quiet day leaves a gap in the foreground. On an active day the tower rises by `21 + round(10.3 × log₂(1 + contributions))` pixels. The logarithm keeps a day with one contribution visible next to October 25, which had 152. The hills, low buildings and reflections fill in the background.

The bike stays near the camera. Its wheels spin while the railing, road markings and distant train move at different speeds. The loop is 144 frames at 20 fps, drawn at 600 × 210 pixels and doubled for display.

## Signs and workshop windows

The LinkedIn, LeetCode and Repos signs share a 60-frame loop. A pulse of light travels along each top edge, a quarter cycle apart. On a phone the icons move above the lettering so all three links still fit on one line. The Project Notes sign opens the list of projects in place.

The [QuestControl](https://github.com/so-s1m4/QuestControl) radio, [AI Router](https://github.com/so-s1m4/ai-router) terminal and [Botball Lab](https://github.com/so-s1m4/botball_app) robot each have their own loop. The three windows are 192 × 151 pixels before scaling. On narrow screens the signs and captions move beside the rooms, making three 390 × 105 scenes. The same drawing functions render both layouts. The covers are illustrations of the projects.

The two ticket stubs link to the school’s competition report and the certificate issuer. Light sweeps across the medal and seal, then a scanner reads each barcode. The tickets and shop signs use the same seven-row alphabet.

## Last train home

The little train on the far bank has its own [puzzle on my profile](https://github.com/so-s1m4#last-train-home). The three platform signs are HTML `<details>` elements. GitHub handles opening each gate, so the puzzle works without a script or a separate site.

The station and carriage share a 510 × 162 canvas. The profile version adds a 40-pixel play sign below the station. Click anywhere on the scene to open the puzzle. The station loops every 72 frames. In the carriage the skyline moves six pixels per frame, so the 576-pixel strip wraps around in exactly 96 frames.

Each animation on the profile has a still for readers who prefer reduced motion. The links and puzzle work in both modes.

## Rebuild

With Node.js and npm, run the following from this directory.

```sh
npm ci
npm run build
```

This redraws the animations, still frames, icons and wallpapers in [assets](../assets). The skyline uses the checked-in [daily totals](days.json). The build works offline once the dependencies are installed.

To draw a new date range, run `npm run refresh` instead. It uses curl to read the public contribution calendar, checks its totals, saves the last 120 completed days and rebuilds the scene. The dates in the project notes and this file are editorial text.

## Files

- [ride.cjs](ride.cjs) draws the skyline, lettering, sky, water and highway.
- [rider.cjs](rider.cjs) draws the bike and rider.
- [pixel.cjs](pixel.cjs) handles drawing, palette selection and frame encoding.
- [objects.cjs](objects.cjs) draws the radio and terminal used in the windows.
- [studios.cjs](studios.cjs) renders both layouts and animates the robot, its forks and the conveyor.
- [letters.cjs](letters.cjs) draws the pixel lettering.
- [tickets.cjs](tickets.cjs) draws the medal, rosette and ticket stubs.
- [icons.cjs](icons.cjs) draws the 20 × 20 navigation and project sprites.
- [signs.cjs](signs.cjs) animates the links, project icons and both fold-out signs.
- [station.cjs](station.cjs) draws the station, the train and a cat in a red scarf.
- [wallpapers.cjs](wallpapers.cjs) frames the ride for a 3840 × 2160 desktop and a 1440 × 3200 phone.
- [calendar.cjs](calendar.cjs) reads dates and counts without credentials.
