// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 490,
  playerSpeed: 7.2,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.9, spawnRate: 1.5 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.5, spawnRate: 1.7 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 4.2, spawnRate: 1.95 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.6, spawnRate: 2.1 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.9, spawnRate: 2.25 },
  { id: 6, name: 'Void Horizon', orbs: 24, orbSpeed: 5.5, spawnRate: 2.5 },
];
