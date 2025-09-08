'use client';

import { Fighter } from '@/lib/types';
import { calculateFighterPower, getRarityColor, getElementColor } from '@/lib/utils';
import { Shield, Sword, Zap, Heart, Wind } from 'lucide-react';

interface FighterCardProps {
  fighter: Fighter;
  variant?: 'small' | 'large' | 'battle';
  selected?: boolean;
  onClick?: () => void;
}

export function FighterCard({ 
  fighter, 
  variant = 'large', 
  selected = false,
  onClick 
}: FighterCardProps) {
  const power = calculateFighterPower(fighter);
  const rarityColor = getRarityColor(fighter.rarity);
  const elementColor = getElementColor(fighter.element);

  if (variant === 'small') {
    return (
      <div 
        className={`fighter-card ${selected ? 'glow-border' : ''}`}
        onClick={onClick}
      >
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-lg">⚔️</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold">{fighter.name}</h3>
              <span className={`text-xs px-2 py-1 rounded ${rarityColor} border`}>
                {fighter.rarity}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Lv.{fighter.level}</span>
              <span>•</span>
              <span className={elementColor}>{fighter.element}</span>
              <span>•</span>
              <span>{power} PWR</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'battle') {
    return (
      <div className="glass-card p-4 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-3 flex items-center justify-center">
          <span className="text-2xl">⚔️</span>
        </div>
        <h3 className="font-bold text-lg mb-1">{fighter.name}</h3>
        <div className="text-sm text-gray-400 mb-3">
          Lv.{fighter.level} • {power} PWR
        </div>
        
        {/* Health Bar */}
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Health</span>
            <span>{fighter.baseStats.health}/{fighter.baseStats.health}</span>
          </div>
          <div className="stat-bar">
            <div className="stat-fill w-full"></div>
          </div>
        </div>

        {/* Energy Bar */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Energy</span>
            <span>{fighter.baseStats.energy}/{fighter.baseStats.energy}</span>
          </div>
          <div className="stat-bar">
            <div className="stat-fill w-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`fighter-card ${selected ? 'glow-border' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-2xl">⚔️</span>
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-lg">{fighter.name}</h3>
            <span className={`text-xs px-2 py-1 rounded ${rarityColor} border`}>
              {fighter.rarity}
            </span>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
            <span>Level {fighter.level}</span>
            <span className={elementColor}>
              {fighter.element.charAt(0).toUpperCase() + fighter.element.slice(1)}
            </span>
            <span className="text-yellow-400">{power} PWR</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center space-x-1">
              <Heart className="w-3 h-3 text-red-400" />
              <span>{fighter.baseStats.health}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Sword className="w-3 h-3 text-orange-400" />
              <span>{fighter.baseStats.attack}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Shield className="w-3 h-3 text-blue-400" />
              <span>{fighter.baseStats.defense}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Wind className="w-3 h-3 text-cyan-400" />
              <span>{fighter.baseStats.speed}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
