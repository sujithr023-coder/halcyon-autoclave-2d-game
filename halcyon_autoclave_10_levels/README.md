# Halcyon Autoclave — 10-level Antigravity IDE project

A playable 2D HTML5 Canvas action-puzzle game with **10 distinct levels and 20 cycles** (two pressure puzzles per level). Later levels add moving moon-tide eddies and progressively shorter time limits.

## Open in Antigravity IDE
1. Download and extract `halcyon_autoclave_10_levels_antigravity.zip`.
2. In Antigravity IDE, choose **Open Folder** and select `halcyon_autoclave_10_levels`.
3. Open a terminal in that folder and run `python -m http.server 8000`.
4. Open `http://localhost:8000` in the browser or IDE preview.

No npm install or build step is required. It uses native JavaScript ES modules.

## Controls
- WASD / Arrow keys: move
- E: rotate the nearest valve (stand close)
- Space: switch HIGH FRICTION / ZERO FRICTION
- Enter: sterilize the sealed tray
- Mouse/touch: tap valves to rotate; tap the central autoclave to sterilize
- Restart button: restart the expedition

## Puzzle rule
Pressure = valve 1 + (2 × valve 2) + (3 × valve 3). Each valve cycles 0–3. Match the displayed target and required room state before the timer expires. Avoid the moving eddy from Level 3 onward.

## Ten levels
1. Sheltered Cove — introductory calibration
2. Tideline Gallery — calm current
3. Brine Arches — first moving eddy
4. Moonglass Basin — faster current
5. Saltwind Chamber — cross-current pressure
6. Drowned Foundry — tighter time window
7. Pearl-Shale Vault — rapid tide rotation
8. Abyssal Kiln — high-pressure challenge
9. Lunar Breakwater — converging currents
10. Halcyon Core — final sequence

## Project structure
`index.html`, `styles.css`, `README.md`; `src/main.js`, `src/config.js`, `src/input.js`, `src/audio.js`, `src/ui.js`; `src/entities/`; `src/systems/`; and `src/levels/level1.js` through `level10.js`.

The source is intentionally readable and maintainable rather than using anti-debugging or debugger-evasion tricks.
