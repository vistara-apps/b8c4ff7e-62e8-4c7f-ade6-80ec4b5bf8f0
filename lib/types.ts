export interface User {
  userId: string;
  walletAddress: string;
  ownedFighters: string[];
  tokenBalance: number;
  xp: number;
  wins: number;
  losses: number;
}

export interface Fighter {
  fighterId: string;
  ownerId: string;
  name: string;
  baseStats: FighterStats;
  abilities: Ability[];
  level: number;
  cosmeticUpgrades: string[];
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  element: 'fire' | 'water' | 'earth' | 'air' | 'light' | 'dark';
}

export interface FighterStats {
  health: number;
  attack: number;
  defense: number;
  speed: number;
  energy: number;
}

export interface Ability {
  abilityId: string;
  name: string;
  description: string;
  type: 'attack' | 'defense' | 'support' | 'ultimate';
  energyCost: number;
  cooldown: number;
  statModifier: Partial<FighterStats>;
  damage?: number;
}

export interface Match {
  matchId: string;
  player1Id: string;
  player2Id: string;
  fighter1Id: string;
  fighter2Id: string;
  winnerId?: string;
  loserId?: string;
  startTime: Date;
  endTime?: Date;
  arenaMode: 'casual' | 'ranked' | 'tournament';
  status: 'waiting' | 'active' | 'completed';
}

export interface BattleAction {
  playerId: string;
  fighterId: string;
  abilityId: string;
  targetId: string;
  timestamp: Date;
}

export interface GameState {
  currentUser: User | null;
  selectedFighter: Fighter | null;
  currentMatch: Match | null;
  isInBattle: boolean;
  matchmaking: boolean;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: number;
}
