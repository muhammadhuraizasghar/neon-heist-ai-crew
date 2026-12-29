# Security Policy

## Supported version

Security fixes are applied to the current `main` branch (version 1.0.0). Older
snapshots and forks are not maintained separately.

## What this game does with data

Neon Heist is a static browser game. It has no backend, account system,
analytics, or server-side storage of its own.

- Settings and the local leaderboard are stored in the browser under
  `localStorage` keys prefixed with `neon:` (see `src/storage.js`). Clearing
  site data for the game's origin removes them.
- The optional ElevenLabs voice provider is off by default. If a player enters
  an API key and voice ID in Settings, the key is kept in that browser's
  `localStorage` and sent only to `api.elevenlabs.io` as the `xi-api-key`
  header for urgent speech and test calls (see `src/audio.js`). Use the
  **Clear key** control to remove it, and never use a key with broader
  permissions than text-to-speech on a shared machine.
- MIRA, mission generation, and scoring run locally with seeded randomness.
  No gameplay data leaves the device unless the player enables the optional
  voice provider above.

## Reporting a problem

Please do not open a public issue containing an API key, a screenshot with a
key visible, or other private data. For anything sensitive, contact the
repository owner through their GitHub profile first and share only the
minimum detail needed to reproduce the issue. For non-sensitive bugs, a
normal issue is fine: include the seed, district, difficulty, browser, and
graphics mode so the run can be reproduced.

Never commit API keys or `.env` files to this repository. If a key is ever
committed by mistake, revoke it at the provider immediately; removing the
commit does not undo the exposure.
