// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 480,
  playerSpeed: 7.0,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.8, spawnRate: 1.45 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.4, spawnRate: 1.65 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 4.1, spawnRate: 1.9 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.5, spawnRate: 2.05 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.8, spawnRate: 2.2 },
  { id: 6, name: 'Void Horizon', orbs: 24, orbSpeed: 5.4, spawnRate: 2.45 },
];
