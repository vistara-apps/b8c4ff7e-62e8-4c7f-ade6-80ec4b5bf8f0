'use client';

import { Ability } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';

interface AbilityButtonProps {
  ability: Ability;
  variant?: 'active' | 'inactive';
  disabled?: boolean;
  onClick?: () => void;
}

export function AbilityButton({ 
  ability, 
  variant = 'active', 
  disabled = false,
  onClick 
}: AbilityButtonProps) {
  const getTypeColor = (type: Ability['type']) => {
    switch (type) {
      case 'attack':
        return 'border-red-500 text-red-400';
      case 'defense':
        return 'border-blue-500 text-blue-400';
      case 'support':
        return 'border-green-500 text-green-400';
      case 'ultimate':
        return 'border-purple-500 text-purple-400';
      default:
        return 'border-gray-500 text-gray-400';
    }
  };

  const typeColor = getTypeColor(ability.type);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'glass-card p-3 text-left transition-all duration-200 border',
        variant === 'active' && !disabled 
          ? `${typeColor} hover:bg-opacity-20 hover:shadow-glow` 
          : 'border-gray-600 text-gray-500',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-sm">{ability.name}</h4>
        <div className="flex items-center space-x-1 text-xs">
          <Zap className="w-3 h-3" />
          <span>{ability.energyCost}</span>
        </div>
      </div>
      
      <p className="text-xs text-gray-400 mb-2">{ability.description}</p>
      
      <div className="flex items-center justify-between text-xs">
        <span className={`px-2 py-1 rounded border ${typeColor}`}>
          {ability.type}
        </span>
        {ability.damage && (
          <span className="text-red-400">
            {ability.damage} DMG
          </span>
        )}
      </div>
    </button>
  );
}
