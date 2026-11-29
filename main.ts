// Answers every cube in /input: a solution file a cube at /output, found by the two-phase search run on
// for the shortest answer it reaches inside one shared node budget.
//
// The wall budget is 60 seconds for the whole set, and every entry is run twice with the two runs having
// to agree byte for byte, so the search is bounded by nodes, never by the clock: a run stops when the
// node budget is spent, which is the same on every machine and on every run.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One set is 10 cubes and one wall of 60 s covers them all. The search is bounded by nodes, so its cost
// is the same on every machine and on every run; this budget was sized on a fast machine and leaves room
// for a grading host several times slower.
const PER_CUBE_NODES = 50_000_000;

initTables();

for (const id of readdirSync(I).sort()) {
  const file = join(I, id, 'cube.txt');
  const cube = Cube.fromFacelets(readFileSync(file, 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);

  // a first answer at 22 moves, so a solution is never missing, then the same search run on for shorter
  const seed = solve(cube, { maxLength: 22, nodes: 200_000, first: true });
  let best = seed.moves;
  const left = PER_CUBE_NODES - seed.nodes;
  if (left > 0) {
    const limit = best !== null ? best.length - 1 : 22;
    const longer = solve(cube, { maxLength: limit, nodes: left, first: false });
    if (longer.moves !== null && (best === null || longer.moves.length < best.length)) best = longer.moves;
  }

  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
