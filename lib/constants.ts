export const GAME_CONFIG = {
  MAX_ENERGY: 100,
  ENERGY_REGEN_RATE: 10, // per turn
  MAX_ABILITIES_PER_FIGHTER: 4,
  BATTLE_TIMEOUT: 300000, // 5 minutes
  MATCHMAKING_TIMEOUT: 60000, // 1 minute
} as const;

export const REWARD_AMOUNTS = {
  WIN_TOKENS: 100,
  LOSS_TOKENS: 25,
  TOURNAMENT_WIN: 500,
  DAILY_LOGIN: 50,
} as const;

export const ARENA_MODES = [
  {
    id: 'casual',
    name: 'Casual Battle',
    description: 'Practice battles with no ranking impact',
    icon: '⚔️',
  },
  {
    id: 'ranked',
    name: 'Ranked Arena',
    description: 'Competitive matches that affect your ranking',
    icon: '🏆',
  },
  {
    id: 'tournament',
    name: 'Tournament',
    description: 'Special events with exclusive rewards',
    icon: '👑',
  },
] as const;

export const FIGHTER_ELEMENTS = [
  { id: 'fire', name: 'Fire', color: 'text-red-400', emoji: '🔥' },
  { id: 'water', name: 'Water', color: 'text-blue-400', emoji: '💧' },
  { id: 'earth', name: 'Earth', color: 'text-green-400', emoji: '🌍' },
  { id: 'air', name: 'Air', color: 'text-cyan-400', emoji: '💨' },
  { id: 'light', name: 'Light', color: 'text-yellow-400', emoji: '✨' },
  { id: 'dark', name: 'Dark', color: 'text-purple-400', emoji: '🌙' },
] as const;
