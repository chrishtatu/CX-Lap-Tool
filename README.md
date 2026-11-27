# CX-Lap-Tool

**made with claude, I unfortunately haven't done any real coding since undergrad, apologies** 

A single-file, offline web app that takes Garmin `.fit` files from lap races (cyclocross) and builds a lap-by-lap analysis: section and corner time by lap, consistency, fastest sections, power and speed along the lap, a course map with a moving-dot replay, and rider-to-rider (or race-to-race) comparisons with a leaderboard.

**Use it online:** https://chrishtatu.github.io/CX-Lap-Tool/

Or download `index.html` and open it in any modern browser. It needs no install and no internet connection.

## Your sections
Draw and name your own sections ("Mine"), then use **Export** to keep them as a file, or **Import** to put them on another copy of the same course. A report saved with "Save report as HTML" holds them too, and **a saved report, even from an older version, can be dropped into the newest version** to open it with the same sections. A start/finish straight that has the lap line in the middle can be one section: tick "Last + first section are one" in the section editor.

## Privacy
Everything runs in your browser. `.fit` files you load are never uploaded anywhere. A report saved with "Save report as HTML" does contain the ride data (including the GPS track), so think before sharing those publicly. The one exception is the optional **Satellite** switch on the course map (off by default): it loads imagery tiles from Esri over the internet, which tells their servers roughly where the course is.

## Quick start
1. Open the app and drop in a `.fit` file (or tap to choose one).
2. The race start and finish are found from power; laps from the lap line. Both can be adjusted in Settings.
   If the laps are split in the wrong places (for example, the Garmin's lap markers are off), set **Lap splitting** to
   **Set by hand** and fix the lap ends: type them, or drag them on the timeline. A lap end only needs to be roughly right,
   because it snaps to the moment you passed the lap line.
   If the grid is a little before the official start/finish line, move the lap line to the real line (**Pick lap line on map**, or nudge it along the course in Settings). The run-in from the grid to the line is then cut off lap 1 and shown separately, so lap 1 is a lap like the others.
3. Add more files ("Add rider") from the same course to compare riders, or the same rider on different days.

## For developers
How the code is organised, and why it was built the way it was, is in [ARCHITECTURE.md](ARCHITECTURE.md).
