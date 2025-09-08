import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Fighter, Ability, FighterStats } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateFighterPower(fighter: Fighter): number {
  const stats = fighter.baseStats;
  const rarityMultiplier = {
    common: 1,
    rare: 1.2,
    epic: 1.5,
    legendary: 2
  }[fighter.rarity];

  const basePower = (
    stats.health * 0.5 +
    stats.attack * 2 +
    stats.defense * 1.5 +
    stats.speed * 1.2 +
    stats.energy * 0.3
  );

  return Math.floor(basePower * rarityMultiplier * fighter.level);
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

export function formatTokenAmount(amount: number | bigint): string {
  const num = typeof amount === 'bigint' ? Number(amount) : amount;
  
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  
  return num.toString();
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Mock data generators for development
export function generateMockFighter(
  id: string, 
  ownerId: string, 
  rarity?: 'common' | 'rare' | 'epic' | 'legendary'
): Fighter {
  const elements = ['fire', 'water', 'earth', 'air', 'light', 'dark'] as const;
  const rarities = ['common', 'rare', 'epic', 'legendary'] as const;
  const names = [
    'Blazing Phoenix', 'Frost Guardian', 'Earth Shaker', 'Wind Walker',
    'Light Bringer', 'Shadow Dancer', 'Thunder Strike', 'Crystal Sage',
    'Iron Fist', 'Mystic Warrior', 'Flame Sword', 'Ice Shield',
    'Storm Caller', 'Void Walker', 'Solar Flare', 'Lunar Eclipse',
    'Titan Crusher', 'Spirit Guide', 'Chaos Bringer', 'Harmony Keeper'
  ];

  const element = elements[Math.floor(Math.random() * elements.length)];
  const fighterRarity = rarity || rarities[Math.floor(Math.random() * rarities.length)];
  const name = names[Math.floor(Math.random() * names.length)];

  // Base stats vary by rarity with more balanced scaling
  const rarityMultipliers = {
    common: { base: 1, variance: 0.1 },
    rare: { base: 1.3, variance: 0.15 },
    epic: { base: 1.7, variance: 0.2 },
    legendary: { base: 2.2, variance: 0.25 }
  };

  const multiplier = rarityMultipliers[fighterRarity];

  const baseStats: FighterStats = {
    health: Math.floor((100 + (Math.random() - 0.5) * 40) * multiplier.base * (1 + (Math.random() - 0.5) * multiplier.variance)),
    attack: Math.floor((25 + (Math.random() - 0.5) * 20) * multiplier.base * (1 + (Math.random() - 0.5) * multiplier.variance)),
    defense: Math.floor((20 + (Math.random() - 0.5) * 15) * multiplier.base * (1 + (Math.random() - 0.5) * multiplier.variance)),
    speed: Math.floor((15 + (Math.random() - 0.5) * 20) * multiplier.base * (1 + (Math.random() - 0.5) * multiplier.variance)),
    energy: Math.floor((60 + (Math.random() - 0.5) * 40) * multiplier.base * (1 + (Math.random() - 0.5) * multiplier.variance)),
  };

  const abilities = generateMockAbilities(element, fighterRarity);

  return {
    fighterId: id,
    ownerId,
    name,
    baseStats,
    abilities,
    level: 1,
    cosmeticUpgrades: [],
    rarity: fighterRarity,
    element,
  };
}

function generateMockAbilities(element: string, rarity: string): Ability[] {
  const abilityTemplates = {
    fire: [
      { name: 'Fireball', type: 'attack', damage: 25, energyCost: 20, description: 'Launch a blazing fireball at your opponent' },
      { name: 'Flame Shield', type: 'defense', energyCost: 15, description: 'Surround yourself with protective flames' },
      { name: 'Inferno', type: 'ultimate', damage: 50, energyCost: 40, description: 'Unleash a devastating inferno' },
      { name: 'Ember Strike', type: 'attack', damage: 15, energyCost: 12, description: 'Quick fire attack with burn chance' },
    ],
    water: [
      { name: 'Water Blast', type: 'attack', damage: 20, energyCost: 18, description: 'Powerful water projectile attack' },
      { name: 'Healing Wave', type: 'support', energyCost: 25, description: 'Restore health with healing waters' },
      { name: 'Tsunami', type: 'ultimate', damage: 45, energyCost: 35, description: 'Massive tidal wave attack' },
      { name: 'Ice Shard', type: 'attack', damage: 18, energyCost: 16, description: 'Sharp ice projectile that may slow' },
    ],
    earth: [
      { name: 'Rock Throw', type: 'attack', damage: 30, energyCost: 22, description: 'Hurl a massive boulder' },
      { name: 'Stone Armor', type: 'defense', energyCost: 20, description: 'Increase defense with stone protection' },
      { name: 'Earthquake', type: 'ultimate', damage: 55, energyCost: 45, description: 'Shake the ground with tremendous force' },
      { name: 'Mud Trap', type: 'support', energyCost: 18, description: 'Slow enemy movement with sticky mud' },
    ],
    air: [
      { name: 'Wind Slash', type: 'attack', damage: 22, energyCost: 16, description: 'Cutting wind attack with high speed' },
      { name: 'Speed Boost', type: 'support', energyCost: 18, description: 'Increase movement and attack speed' },
      { name: 'Tornado', type: 'ultimate', damage: 40, energyCost: 38, description: 'Devastating whirlwind attack' },
      { name: 'Gust', type: 'attack', damage: 12, energyCost: 10, description: 'Quick wind attack that may push back' },
    ],
    light: [
      { name: 'Light Beam', type: 'attack', damage: 28, energyCost: 24, description: 'Focused beam of pure light energy' },
      { name: 'Divine Protection', type: 'defense', energyCost: 22, description: 'Holy barrier that blocks damage' },
      { name: 'Radiance', type: 'ultimate', damage: 48, energyCost: 42, description: 'Blinding light that purifies enemies' },
      { name: 'Flash', type: 'support', energyCost: 14, description: 'Blind opponent temporarily' },
    ],
    dark: [
      { name: 'Shadow Strike', type: 'attack', damage: 26, energyCost: 20, description: 'Strike from the shadows with precision' },
      { name: 'Dark Veil', type: 'defense', energyCost: 18, description: 'Cloak yourself in protective darkness' },
      { name: 'Void', type: 'ultimate', damage: 52, energyCost: 40, description: 'Consume enemy in absolute darkness' },
      { name: 'Drain', type: 'support', energyCost: 16, description: 'Steal energy from your opponent' },
    ],
  };

  const templates = abilityTemplates[element as keyof typeof abilityTemplates] || abilityTemplates.fire;
  
  // Number of abilities based on rarity
  const abilityCount = {
    common: 3,
    rare: 3,
    epic: 4,
    legendary: 4
  }[rarity];

  const selectedTemplates = templates.slice(0, abilityCount);
  
  return selectedTemplates.map((template, index) => ({
    abilityId: `${element}_${template.name.toLowerCase().replace(/\s+/g, '_')}_${index}`,
    name: template.name,
    description: template.description,
    type: template.type as 'attack' | 'defense' | 'support' | 'ultimate',
    energyCost: template.energyCost,
    cooldown: template.type === 'ultimate' ? 3 : template.type === 'support' ? 2 : 1,
    damage: template.damage,
    statModifier: getStatModifierForAbility(template.type, template.name),
  }));
}

function getStatModifierForAbility(type: string, name: string): Partial<FighterStats> {
  const modifiers: Record<string, Partial<FighterStats>> = {
    'Flame Shield': { defense: 10 },
    'Stone Armor': { defense: 15 },
    'Divine Protection': { defense: 12 },
    'Dark Veil': { defense: 8 },
    'Speed Boost': { speed: 20 },
    'Healing Wave': { health: 30 },
  };

  return modifiers[name] || {};
}

// Utility functions for game mechanics
export function calculateDamage(
  attacker: Fighter, 
  defender: Fighter, 
  ability: Ability
): number {
  const baseDamage = ability.damage || 0;
  const attackBonus = attacker.baseStats.attack * 0.1;
  const defenseReduction = defender.baseStats.defense * 0.05;
  
  const finalDamage = Math.max(1, Math.floor(baseDamage + attackBonus - defenseReduction));
  
  // Add some randomness (±20%)
  const variance = 0.2;
  const randomMultiplier = 1 + (Math.random() - 0.5) * variance;
  
  return Math.floor(finalDamage * randomMultiplier);
}

export function calculateWinProbability(fighter1: Fighter, fighter2: Fighter): number {
  const f1Power = calculateFighterPower(fighter1);
  const f2Power = calculateFighterPower(fighter2);
  
  // Use logistic function for probability calculation
  const powerDiff = f1Power - f2Power;
  const probability = 1 / (1 + Math.exp(-powerDiff / 100));
  
  return Math.max(0.1, Math.min(0.9, probability)); // Clamp between 10% and 90%
}
