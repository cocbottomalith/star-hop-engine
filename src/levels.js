// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 520,
  playerSpeed: 7.8,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Nebula Gate', orbs: 7, orbSpeed: 3.1, spawnRate: 1.45 },
  { id: 2, name: 'Comet Arc', orbs: 11, orbSpeed: 3.7, spawnRate: 1.65 },
  { id: 3, name: 'Nova Peak', orbs: 15, orbSpeed: 4.4, spawnRate: 1.9 },
  { id: 4, name: 'Stellar Drift', orbs: 18, orbSpeed: 4.8, spawnRate: 2.05 },
  { id: 5, name: 'Deep Orbit', orbs: 20, orbSpeed: 5.1, spawnRate: 2.2 },
  { id: 6, name: 'Void Horizon', orbs: 24, orbSpeed: 5.7, spawnRate: 2.45 },
  { id: 7, name: 'Quasar Leap', orbs: 27, orbSpeed: 6.0, spawnRate: 2.6 },
];
