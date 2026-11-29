// A drop-in for make.fun's two-phase 1.0.0 that spends a node budget on the shortest solution it can
// reach, instead of stopping at the first answer of at most 22 moves.
//
// The score is 200 for solving plus 800 x min(1, par / moves)^2, so length dominates: 22 moves earns
// about 570, 20 about 670, and par (14 to 16) the full 1000. The search below is the house baseline's
// own, asked to keep going: it lowers the length limit as it finds answers and keeps the shortest.
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

export { Cube, moveName, initTables, solve };

/**
 * The shortest solution of `cube` the search reaches within `budget` nodes. Two passes: a first answer
 * at 22 to know a solution exists, then the same search run on for shorter ones, which is where the
 * budget goes.
 */
export function solveShortest(cube, budget) {
  const seed = solve(cube, { maxLength: 22, nodes: Math.min(budget, 200000), first: true });
  let best = seed.moves;
  const spent = seed.nodes;
  const left = budget - spent;
  if (left > 0) {
    const longer = solve(cube, { maxLength: best !== null ? best.length - 1 : 22, nodes: left, first: false });
    if (longer.moves !== null && (best === null || longer.moves.length < best.length)) best = longer.moves;
  }
  return best ?? [];
}
