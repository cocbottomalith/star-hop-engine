// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 460,
  playerSpeed: 6.7,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 2.6, spawnRate: 1.35 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.2, spawnRate: 1.55 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 3.9, spawnRate: 1.8 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.3, spawnRate: 1.95 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 4.6, spawnRate: 2.1 },
  { id: 6, name: 'Void Horizon', orbs: 24, orbSpeed: 5.2, spawnRate: 2.35 },
];
