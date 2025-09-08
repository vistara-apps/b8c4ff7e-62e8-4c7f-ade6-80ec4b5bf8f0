import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Fighter, FighterStats } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateFighterPower(fighter: Fighter): number {
  const { health, attack, defense, speed, energy } = fighter.baseStats;
  return Math.floor((health + attack + defense + speed + energy) * (fighter.level / 10 + 1));
}

export function getRarityColor(rarity: Fighter['rarity']): string {
  switch (rarity) {
    case 'common':
      return 'text-gray-400 border-gray-400';
    case 'rare':
      return 'text-blue-400 border-blue-400';
    case 'epic':
      return 'text-purple-400 border-purple-400';
    case 'legendary':
      return 'text-orange-400 border-orange-400';
    default:
      return 'text-gray-400 border-gray-400';
  }
}

export function getElementColor(element: Fighter['element']): string {
  switch (element) {
    case 'fire':
      return 'text-red-400';
    case 'water':
      return 'text-blue-400';
    case 'earth':
      return 'text-green-400';
    case 'air':
      return 'text-cyan-400';
    case 'light':
      return 'text-yellow-400';
    case 'dark':
      return 'text-purple-400';
    default:
      return 'text-gray-400';
  }
}

export function formatTokenAmount(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`;
  }
  return amount.toString();
}

export function generateMockFighter(id: string, ownerId: string): Fighter {
  const names = ['Seraph', 'Paladin', 'Guardian', 'Crusader', 'Templar', 'Archangel'];
  const rarities: Fighter['rarity'][] = ['common', 'rare', 'epic', 'legendary'];
  const elements: Fighter['element'][] = ['fire', 'water', 'earth', 'air', 'light', 'dark'];
  
  const rarity = rarities[Math.floor(Math.random() * rarities.length)];
  const element = elements[Math.floor(Math.random() * elements.length)];
  
  const baseStatMultiplier = {
    common: 1,
    rare: 1.2,
    epic: 1.5,
    legendary: 2
  }[rarity];

  return {
    fighterId: id,
    ownerId,
    name: names[Math.floor(Math.random() * names.length)],
    rarity,
    element,
    level: Math.floor(Math.random() * 50) + 1,
    baseStats: {
      health: Math.floor((80 + Math.random() * 40) * baseStatMultiplier),
      attack: Math.floor((60 + Math.random() * 30) * baseStatMultiplier),
      defense: Math.floor((50 + Math.random() * 25) * baseStatMultiplier),
      speed: Math.floor((40 + Math.random() * 20) * baseStatMultiplier),
      energy: Math.floor((100 + Math.random() * 50) * baseStatMultiplier),
    },
    abilities: generateMockAbilities(),
    cosmeticUpgrades: [],
  };
}

export function generateMockAbilities() {
  return [
    {
      abilityId: '1',
      name: 'Divine Strike',
      description: 'A powerful holy attack that deals extra damage to dark enemies',
      type: 'attack' as const,
      energyCost: 30,
      cooldown: 2,
      damage: 45,
      statModifier: {},
    },
    {
      abilityId: '2',
      name: 'Sacred Shield',
      description: 'Increases defense and provides damage reduction',
      type: 'defense' as const,
      energyCost: 25,
      cooldown: 3,
      statModifier: { defense: 20 },
    },
    {
      abilityId: '3',
      name: 'Blessing of Speed',
      description: 'Increases speed and allows for additional actions',
      type: 'support' as const,
      energyCost: 20,
      cooldown: 4,
      statModifier: { speed: 15 },
    },
  ];
}
