// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 400,
  playerSpeed: 6.0,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.5, spawnRate: 1.25 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.1, spawnRate: 1.45 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 3.8, spawnRate: 1.7 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.2, spawnRate: 1.85 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.5, spawnRate: 2.0 },
];
