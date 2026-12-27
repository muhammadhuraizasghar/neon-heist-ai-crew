# Hackathon submission

## Title
Neon Heist: AI Crew

## Short summary (187 characters)
Infiltrate a three-district 3D city with MIRA, an AI crew that generates missions, warns of autonomous drone patrols, adapts difficulty, and helps you hack, escort, and escape a guardian.

## Description
Neon Heist: AI Crew is an original browser action heist where the player infiltrates three distinct sectors of a futuristic city. Start in Neon Market, where the first mission teaches players to navigate patrols, recover scattered data shards and hack a guarded terminal. Data Harbor follows with additional terminals and a vulnerable courier that must be accompanied through the logistics grid. The final operation takes place in Skyline Vault, where a guardian drone changes attack patterns and must be defeated by synchronizing EMP pylons, closing the distance, and using an EMP during its vulnerable window. Extraction completes each mission and the campaign ends with a final score.

MIRA, the Mission Intelligence and Route Assistant, is an in-game local intelligence system rather than a cosmetic chat window. It responds to actual pickups, hacking progress, alert levels, health, escort proximity, timing, extraction and boss phases. It generates mission names, risk descriptions and seeded objectives; after an operation, it summarizes the player's statistics and adapts the next district's challenge. Autonomous enemies use perception, line-of-sight, patrol and pursuit states, search behavior and obstacle-aware route planning. The player's decisions determine how much pressure they face and which upgrade recommendation MIRA offers.

Each run begins with a shareable seed, a district-specific briefing and an event modifier. Players choose from Story, Normal and Hardcore modes. Upgrades alter speed, hacking duration, shielding, EMP capacity or scoring opportunities. The leaderboard stores scores locally rather than presenting fabricated global results.

The game renders original, procedurally constructed 3D environments, buildings and objects with a perspective camera, materials and lighting. A software rendering fallback supports browsers without WebGL, though at reduced visual fidelity. Desktop keyboard controls and mobile touch controls are provided. Original synthesized audio and optional browser narration reinforce interaction. A free, static browser deployment requires no external assets, subscription or account to play once published on GitHub Pages. The optional ElevenLabs integration needs user-provided credentials; it was not called in the tested preview.

## Technologies
HTML5, CSS3, JavaScript ES modules, Three.js, Canvas 2D software projection, Web Audio, Web Speech API, localStorage, optional ElevenLabs TTS, Node tests, GitHub Pages.

## AI usage
ChatGPT generated and refined the implementation from the builder's detailed requirements and feedback; procedural graphics and sound are code-created. The in-game AI is local deterministic/heuristic logic, not a remote large language model. MIRA generates and responds to game context, enemies employ state machines and pathfinding, and adaptation reflects previous performance. ElevenLabs integration is optional and not actually used in the tested demo; do not claim award eligibility without testing.

## Links
- Owner preview: https://neon-heist-ai-crew.redmixer256.chatgpt.site (private, for review only)
- Public playable: TO_BE_FILLED_AFTER_GITHUB_PAGES_DEPLOY
- GitHub: TO_BE_FILLED_AFTER_REPO_PUSH
- Video: TO_BE_FILLED_AFTER_YOUTUBE_UPLOAD
- PDF: TO_BE_FILLED_AFTER_PDF_EXPORT

Confirm official rules and deadline before submitting. Cover SVG included; capture genuine menu, district, escort, boss and victory screenshots after a full browser playtest.
