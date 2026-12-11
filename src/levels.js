// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 370,
  playerSpeed: 5.6,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.35, spawnRate: 1.15 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 2.95, spawnRate: 1.35 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 3.65, spawnRate: 1.6 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.0, spawnRate: 1.75 },
];
// tuned spawn and radius for better flow
