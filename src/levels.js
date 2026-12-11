// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 410,
  playerSpeed: 6.2,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.5, spawnRate: 1.3 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.1, spawnRate: 1.5 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 3.8, spawnRate: 1.75 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.2, spawnRate: 1.9 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.5, spawnRate: 2.05 },
];
