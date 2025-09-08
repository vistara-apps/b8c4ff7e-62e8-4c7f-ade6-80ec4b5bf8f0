import { Address } from 'viem';

// Contract addresses on Base network
export const CONTRACT_ADDRESSES = {
  FIGHTER_NFT: '0x1234567890123456789012345678901234567890' as Address, // Replace with actual deployed address
  GAME_TOKEN: '0x2345678901234567890123456789012345678901' as Address, // Replace with actual deployed address
  BATTLE_ARENA: '0x3456789012345678901234567890123456789012' as Address, // Replace with actual deployed address
} as const;

// Fighter NFT Contract ABI (ERC-721 with game-specific functions)
export const FIGHTER_NFT_ABI = [
  // Standard ERC-721 functions
  {
    inputs: [{ name: 'to', type: 'address' }],
    name: 'safeMint',
    outputs: [{ name: 'tokenId', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'ownerOf',
    outputs: [{ name: '', type: 'address' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  // Game-specific functions
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'getFighterStats',
    outputs: [
      {
        components: [
          { name: 'health', type: 'uint256' },
          { name: 'attack', type: 'uint256' },
          { name: 'defense', type: 'uint256' },
          { name: 'speed', type: 'uint256' },
          { name: 'energy', type: 'uint256' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { name: 'tokenId', type: 'uint256' },
      { name: 'statType', type: 'uint8' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'upgradeStat',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'getFighterMetadata',
    outputs: [
      {
        components: [
          { name: 'name', type: 'string' },
          { name: 'element', type: 'uint8' },
          { name: 'rarity', type: 'uint8' },
          { name: 'level', type: 'uint256' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

// Game Token Contract ABI (ERC-20 with game-specific functions)
export const GAME_TOKEN_ABI = [
  // Standard ERC-20 functions
  {
    inputs: [{ name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'transfer',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  // Game-specific functions
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'mint',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: 'from', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    name: 'burn',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
] as const;

// Battle Arena Contract ABI
export const BATTLE_ARENA_ABI = [
  {
    inputs: [
      { name: 'fighter1Id', type: 'uint256' },
      { name: 'fighter2Id', type: 'uint256' },
      { name: 'arenaMode', type: 'uint8' },
    ],
    name: 'createBattle',
    outputs: [{ name: 'battleId', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: 'battleId', type: 'uint256' },
      { name: 'winnerId', type: 'uint256' },
    ],
    name: 'completeBattle',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'battleId', type: 'uint256' }],
    name: 'getBattleInfo',
    outputs: [
      {
        components: [
          { name: 'fighter1Id', type: 'uint256' },
          { name: 'fighter2Id', type: 'uint256' },
          { name: 'winnerId', type: 'uint256' },
          { name: 'isCompleted', type: 'bool' },
          { name: 'timestamp', type: 'uint256' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'player', type: 'address' }],
    name: 'getPlayerStats',
    outputs: [
      {
        components: [
          { name: 'wins', type: 'uint256' },
          { name: 'losses', type: 'uint256' },
          { name: 'totalBattles', type: 'uint256' },
          { name: 'ranking', type: 'uint256' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

// Contract interaction types
export interface ContractFighterStats {
  health: bigint;
  attack: bigint;
  defense: bigint;
  speed: bigint;
  energy: bigint;
}

export interface ContractFighterMetadata {
  name: string;
  element: number;
  rarity: number;
  level: bigint;
}

export interface ContractBattleInfo {
  fighter1Id: bigint;
  fighter2Id: bigint;
  winnerId: bigint;
  isCompleted: boolean;
  timestamp: bigint;
}

export interface ContractPlayerStats {
  wins: bigint;
  losses: bigint;
  totalBattles: bigint;
  ranking: bigint;
}
