// Print the deterministic mission layout for a seed, without opening the game.
// Usage: node examples/seeded-mission.mjs [seed] [district 0-2] [difficulty]
// The same seed always produces the same modifier, shards, and timer, which
// is what makes bug reports reproducible (see docs/troubleshooting.md).
import { mission, DISTRICTS } from '../src/core.js';

const [seed = 'NEON', districtArg = '0', difficulty = 'Normal'] = process.argv.slice(2);
const idx = Number(districtArg);
if (!Number.isInteger(idx) || idx < 0 || idx >= DISTRICTS.length) {
  console.error(`district must be 0-${DISTRICTS.length - 1}, got: ${districtArg}`);
  process.exit(1);
}

const m = mission(seed, idx, difficulty);
console.log(`${m.name} (${m.d.name}, ${difficulty})`);
console.log(`modifier: ${m.modifier.name} - ${m.modifier.desc}`);
console.log(`timer: ${m.timer}s, score multiplier: ${m.score}`);
console.log(`shards: ${m.shards.length}, terminals: ${m.terminals.length}`);
console.log(`brief: ${m.brief}`);
