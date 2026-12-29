# Troubleshooting

Practical fixes for the issues players and contributors actually hit. The
game is a static site with ES modules (`src/main.js` is the entry point), so
most problems are about how it is served or what the browser allows.

## The page loads but the game never starts

ES modules require HTTP. Opening `index.html` directly from the filesystem
(`file://`) can block module loading. Serve the folder instead:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. No `npm install`, login, or API key is
needed to play.

## The 3D view looks flat or blocky

The GPU route uses Three.js with WebGL2 (`src/scene3d.js`). Browsers or
embedded previews without WebGL fall back to the Canvas software renderer
(`src/soft3d.js`), which draws the same 3D shapes with reduced material
detail. That is expected behaviour, not a broken build. To check the GPU
route, use a current desktop or mobile browser with hardware acceleration
enabled.

## Frame rate drops on a large screen

Lower the graphics quality preset in Settings before changing anything else;
quality and FPS are adjustable in game. The simulation itself is fixed-step
friendly (`src/game.js` updates from `dt`), so a slow frame should not change
mission outcomes, only smoothness. There is no 60 FPS promise on every
device.

## No sound, or MIRA does not speak

Browsers block audio until the first user interaction, so click or press a
key before expecting music (`src/audio.js` creates the `AudioContext`
lazily). Check the independent sound and music sliders, the mute key `M`,
and the voice toggle. Browser speech is the default voice; ElevenLabs is
optional, needs your own key and voice ID in Settings, and is only used for
urgent lines. If speech fails, subtitles still carry every MIRA line.

## Settings or leaderboard look wrong after an update

Both live in `localStorage` under `neon:` keys. Corrupted or hand-edited
values are ignored and defaults are used instead of crashing the game. To
reset everything, clear site data for the game's origin, or use **Clear
key** in Settings to remove only a stored ElevenLabs key.

## Reporting a gameplay bug so it can be reproduced

Missions are seeded, so include the seed, district, difficulty, modifier,
browser, and graphics mode, plus what you expected and what happened.
`node --test` runs the regression suite (seeded mission reachability,
scoring, movement, escort, boss, and victory paths) and should pass before
and after any fix.
