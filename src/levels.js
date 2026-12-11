// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 475,
  playerSpeed: 6.9,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.7, spawnRate: 1.4 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.3, spawnRate: 1.6 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 4.0, spawnRate: 1.85 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.4, spawnRate: 2.0 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.7, spawnRate: 2.15 },
  { id: 6, name: 'Void Horizon', orbs: 24, orbSpeed: 5.3, spawnRate: 2.4 },
];
