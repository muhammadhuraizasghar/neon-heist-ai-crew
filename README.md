# Neon Heist: AI Crew

![Original concept artwork](assets/cover.svg)

Three districts. One AI crew. No clean exit. Neon Heist is an original browser-based third-person 3D action heist for the Ultimate AI Game Hackathon.

Private owner preview: https://neon-heist-ai-crew.redmixer256.chatgpt.site

GitHub Pages target: https://muhammadhuraizasghar.github.io/neon-heist-ai-crew/ (not yet deployed; verify before submission).

## Play

Recover the golden data shards, hold the hack control near terminals, keep the courier safe in Data Harbor, disable the Skyline Vault guardian by linking two pylons and using EMP in range, then reach extraction. Three difficulties, eight mission modifiers, seeded objectives, upgrades, local leaderboard, and MIRA's real-time notices add replayability.

| Control | Desktop | Touch |
|---|---|---|
| Move | WASD / arrows | left joystick |
| Dash | Shift | Dash |
| EMP | Space / Q / click | EMP |
| Hack | Hold E | Hold Hack |
| Pause | P / Escape | Pause |
| Mute | M | Music icon |
| Fullscreen | F | Fullscreen icon |
| Minimap | Tab | always visible |

## Local development

Extract the ZIP, open the project folder, and run `python3 -m http.server 8000`. Visit http://localhost:8000. ES modules require HTTP, so opening index.html directly from the filesystem may not work. No npm install, login, or paid API is required to play.

Run regression tests: `node --test`. Node 24 was used during development. Six tests cover seeded missions and path reachability, scoring, adaptation, movement/dash/EMP, pause, timeout, health loss, retry, three-district progression, escort, boss and victory. The end-to-end progression test moves the simulation state directly to objectives to isolate functionality; it is not a complete human playtest. Actual cloud browser preview verified menu, briefing, movement, first shard, dash, EMP and pause. The cloud browser does not support WebGL, so the actual GPU PBR route requires a WebGL2-capable browser for independent testing. Software perspective renders projected 3D polygons and reduced material detail. Graphics quality and FPS are adjustable. There is no promise of 60 FPS on all devices.

## Game AI

MIRA is a local rule-based mission assistant, not an LLM running in the game. Mission generation uses seeded randomness and validated clear paths. Drones monitor cone visibility, noise and line-of-sight obstacles, switch between patrol, suspicion, chase, search and return, and use grid pathfinding around buildings. MIRA reads actual events and stats, rates performance and adjusts patrol speed and time, then recommends a module. The boss uses telegraphed attacks and a vulnerable shield cycle. The source is split into focused modules.

## Rendering and original assets

Three.js 0.180.0 (vendored, MIT notice in vendor) renders actual 3D meshes, procedural material maps, directional and local lights, and a generated environment reflection map. The fallback uses Canvas software rendering of explicit 3D shapes, with a perspective camera. The map, structures, characters, drone models, icons and cover are original code-created assets. Physics and collision are simplified game simulation with acceleration, dash, damage and obstacle checks, not a rigid-body or photorealistic world engine.

## Architecture

- index.html, styles.css: menu, accessible HUD and responsive touch controls.
- src/main.js: screen transitions and loop; input.js: keyboard and touch.
- src/core.js: maps, missions, deterministic random, collision, route search, score and difficulty.
- src/game.js: player, AI enemy states, escort, objectives, boss, upgrades.
- src/crew.js: MIRA line bank and debrief.
- src/world3d.js, scene3d.js, soft3d.js: GPU and software 3D rendering; render.js: minimap and earlier 2D rendering primitives.
- src/audio.js: original Web Audio synthesis and optional speech.
- src/storage.js: local settings and leaderboard.
- vendor/: Three.js modules and third-party MIT license.
- assets/: original cover and favicon.
- docs/: submission, presentation, video script, AI disclosure.
- tests/: dependency-free Node tests.
- .github/workflows/pages.yml: GitHub Pages deployment.

## Deployment

Create a public GitHub repository, upload the contents of the extracted project folder to its repository root, choose Settings → Pages → Source → GitHub Actions and run the included workflow. Alternatively choose Deploy from a branch, main, root (the .nojekyll file is included). Check the generated URL signed out before submitting to judges. No GitHub repository or public Pages deployment has been created by this package.

## Accessibility and privacy

Story difficulty, subtitles, reduced motion, independent sound/music sliders, voice toggle, graphics presets, keyboard focus, and touch controls are included. No tracking, analytics or server-side persistence. Local leaderboard contains only user-entered scores. ElevenLabs is optional: enter your API key and voice ID in Settings and choose provider ElevenLabs. The key is stored only in this browser's localStorage and sent to ElevenLabs for configured urgent speech/test calls; remove it with Clear key. Use browser speech or subtitles by default. No live ElevenLabs request was made in testing, so do not claim the award qualification.

## License and credits

Game-specific original code/assets: PolyForm Noncommercial License 1.0.0; Required Notice: Copyright (c) 2026 Muhammad Huraiz Asghar. Third-party Three.js remains MIT, see vendor/THREE-LICENSE.txt. Licensor should confirm the license and eligibility before public hackathon publication. Concept and builder: Muhammad Huraiz Asghar, Grezorea AI Game Hackathon Team. ChatGPT implemented code, generated original procedural artwork and synthesis, tested the simulation and prepared documentation. Do not claim prize, user counts or official endorsement.
