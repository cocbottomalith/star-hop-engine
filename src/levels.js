// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 380,
  playerSpeed: 5.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.4, spawnRate: 1.2 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.0, spawnRate: 1.4 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 3.7, spawnRate: 1.65 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.1, spawnRate: 1.8 },
];
// tuned spawn and radius for better flow
