'use client';

import { useState, useEffect } from 'react';
import { Fighter, Ability } from '@/lib/types';
import { FighterCard } from './FighterCard';
import { AbilityButton } from './AbilityButton';
import { generateMockFighter } from '@/lib/utils';

interface BattleArenaProps {
  playerFighter: Fighter;
  onBattleEnd?: (winner: 'player' | 'opponent') => void;
}

export function BattleArena({ playerFighter, onBattleEnd }: BattleArenaProps) {
  const [opponentFighter] = useState(() => generateMockFighter('opp1', 'opponent'));
  const [playerHealth, setPlayerHealth] = useState(playerFighter.baseStats.health);
  const [opponentHealth, setOpponentHealth] = useState(opponentFighter.baseStats.health);
  const [playerEnergy, setPlayerEnergy] = useState(playerFighter.baseStats.energy);
  const [opponentEnergy, setOpponentEnergy] = useState(opponentFighter.baseStats.energy);
  const [currentTurn, setCurrentTurn] = useState<'player' | 'opponent'>('player');
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [selectedAbility, setSelectedAbility] = useState<Ability | null>(null);

  const handleAbilityUse = (ability: Ability) => {
    if (currentTurn !== 'player' || playerEnergy < ability.energyCost) return;

    setSelectedAbility(ability);
    
    // Calculate damage
    const damage = ability.damage || 0;
    const newOpponentHealth = Math.max(0, opponentHealth - damage);
    
    setOpponentHealth(newOpponentHealth);
    setPlayerEnergy(prev => prev - ability.energyCost);
    
    // Add to battle log
    setBattleLog(prev => [...prev, `You used ${ability.name} for ${damage} damage!`]);
    
    // Check for victory
    if (newOpponentHealth <= 0) {
      onBattleEnd?.('player');
      return;
    }
    
    // Switch turns
    setCurrentTurn('opponent');
    
    // Opponent turn (simplified AI)
    setTimeout(() => {
      const opponentAbility = opponentFighter.abilities[Math.floor(Math.random() * opponentFighter.abilities.length)];
      const opponentDamage = opponentAbility.damage || 0;
      const newPlayerHealth = Math.max(0, playerHealth - opponentDamage);
      
      setPlayerHealth(newPlayerHealth);
      setBattleLog(prev => [...prev, `Opponent used ${opponentAbility.name} for ${opponentDamage} damage!`]);
      
      if (newPlayerHealth <= 0) {
        onBattleEnd?.('opponent');
        return;
      }
      
      // Regenerate energy
      setPlayerEnergy(prev => Math.min(playerFighter.baseStats.energy, prev + 20));
      setOpponentEnergy(prev => Math.min(opponentFighter.baseStats.energy, prev + 20));
      
      setCurrentTurn('player');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Battle Arena */}
      <div className="arena-bg rounded-lg p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse-glow"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-glow mb-2">FAITH FIGHTERS</h2>
            <div className="text-sm text-gray-400">
              Turn: {currentTurn === 'player' ? 'Your Turn' : 'Opponent Turn'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Player Fighter */}
            <div className="space-y-3">
              <FighterCard fighter={playerFighter} variant="battle" />
              <div className="glass-card p-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>Health</span>
                  <span>{playerHealth}/{playerFighter.baseStats.health}</span>
                </div>
                <div className="stat-bar mb-2">
                  <div 
                    className="stat-fill bg-gradient-to-r from-red-500 to-pink-500"
                    style={{ width: `${(playerHealth / playerFighter.baseStats.health) * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs mb-1">
                  <span>Energy</span>
                  <span>{playerEnergy}/{playerFighter.baseStats.energy}</span>
                </div>
                <div className="stat-bar">
                  <div 
                    className="stat-fill bg-gradient-to-r from-yellow-400 to-orange-500"
                    style={{ width: `${(playerEnergy / playerFighter.baseStats.energy) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* VS Indicator */}
            <div className="flex items-center justify-center">
              <div className="text-4xl font-bold text-glow animate-pulse-glow">VS</div>
            </div>

            {/* Opponent Fighter */}
            <div className="space-y-3">
              <FighterCard fighter={opponentFighter} variant="battle" />
              <div className="glass-card p-3">
                <div className="flex justify-between text-xs mb-1">
                  <span>Health</span>
                  <span>{opponentHealth}/{opponentFighter.baseStats.health}</span>
                </div>
                <div className="stat-bar mb-2">
                  <div 
                    className="stat-fill bg-gradient-to-r from-red-500 to-pink-500"
                    style={{ width: `${(opponentHealth / opponentFighter.baseStats.health) * 100}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs mb-1">
                  <span>Energy</span>
                  <span>{opponentEnergy}/{opponentFighter.baseStats.energy}</span>
                </div>
                <div className="stat-bar">
                  <div 
                    className="stat-fill bg-gradient-to-r from-yellow-400 to-orange-500"
                    style={{ width: `${(opponentEnergy / opponentFighter.baseStats.energy) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Abilities */}
      <div className="glass-card p-4">
        <h3 className="font-bold mb-3">Choose Your Action</h3>
        <div className="grid grid-cols-2 gap-3">
          {playerFighter.abilities.map((ability) => (
            <AbilityButton
              key={ability.abilityId}
              ability={ability}
              variant={currentTurn === 'player' ? 'active' : 'inactive'}
              disabled={currentTurn !== 'player' || playerEnergy < ability.energyCost}
              onClick={() => handleAbilityUse(ability)}
            />
          ))}
        </div>
      </div>

      {/* Battle Log */}
      <div className="glass-card p-4">
        <h3 className="font-bold mb-3">Battle Log</h3>
        <div className="space-y-1 max-h-32 overflow-y-auto">
          {battleLog.map((log, index) => (
            <div key={index} className="text-sm text-gray-300">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
