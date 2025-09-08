'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { FighterCard } from '@/components/FighterCard';
import { MatchLobby } from '@/components/MatchLobby';
import { BattleArena } from '@/components/BattleArena';
import { Fighter } from '@/lib/types';
import { generateMockFighter } from '@/lib/utils';
import { ARENA_MODES } from '@/lib/constants';
import { Sword, Trophy, Users, Plus } from 'lucide-react';

type GameScreen = 'home' | 'fighters' | 'matchmaking' | 'battle' | 'result';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('home');
  const [selectedFighter, setSelectedFighter] = useState<Fighter | null>(null);
  const [userFighters, setUserFighters] = useState<Fighter[]>([]);
  const [matchmakingMode, setMatchmakingMode] = useState<'waiting' | 'ready'>('waiting');
  const [battleResult, setBattleResult] = useState<'player' | 'opponent' | null>(null);

  useEffect(() => {
    setFrameReady();
    
    // Generate mock fighters for the user
    const mockFighters = [
      generateMockFighter('fighter1', 'user1'),
      generateMockFighter('fighter2', 'user1'),
      generateMockFighter('fighter3', 'user1'),
    ];
    setUserFighters(mockFighters);
    setSelectedFighter(mockFighters[0]);
  }, [setFrameReady]);

  const handleStartMatchmaking = (mode: string) => {
    if (!selectedFighter) return;
    setCurrentScreen('matchmaking');
    setMatchmakingMode('waiting');
    
    // Simulate finding a match
    setTimeout(() => {
      setMatchmakingMode('ready');
    }, 3000);
  };

  const handleStartBattle = () => {
    setCurrentScreen('battle');
  };

  const handleBattleEnd = (winner: 'player' | 'opponent') => {
    setBattleResult(winner);
    setCurrentScreen('result');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setBattleResult(null);
    setMatchmakingMode('waiting');
  };

  const renderHomeScreen = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card p-6 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center animate-float">
          <span className="text-3xl">⚔️</span>
        </div>
        <h1 className="text-2xl font-bold mb-2 text-glow">Welcome to the Arena</h1>
        <p className="text-gray-400">Choose your fighter and prove your worth in battle</p>
      </div>

      {/* Selected Fighter */}
      {selectedFighter && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold">Your Selected Fighter</h2>
          <FighterCard 
            fighter={selectedFighter} 
            selected={true}
            onClick={() => setCurrentScreen('fighters')}
          />
        </div>
      )}

      {/* Arena Modes */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Choose Battle Mode</h2>
        <div className="grid gap-3">
          {ARENA_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => handleStartMatchmaking(mode.id)}
              disabled={!selectedFighter}
              className="glass-card p-4 text-left hover:bg-opacity-15 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{mode.icon}</span>
                <div>
                  <h3 className="font-semibold">{mode.name}</h3>
                  <p className="text-sm text-gray-400">{mode.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-4 text-center">
          <Trophy className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
          <div className="text-lg font-bold">12</div>
          <div className="text-xs text-gray-400">Wins</div>
        </div>
        <div className="glass-card p-4 text-center">
          <Sword className="w-6 h-6 mx-auto mb-2 text-red-400" />
          <div className="text-lg font-bold">8</div>
          <div className="text-xs text-gray-400">Battles</div>
        </div>
        <div className="glass-card p-4 text-center">
          <Users className="w-6 h-6 mx-auto mb-2 text-blue-400" />
          <div className="text-lg font-bold">{userFighters.length}</div>
          <div className="text-xs text-gray-400">Fighters</div>
        </div>
      </div>
    </div>
  );

  const renderFightersScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your Fighters</h1>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Acquire Fighter</span>
        </button>
      </div>

      <div className="space-y-3">
        {userFighters.map((fighter) => (
          <FighterCard
            key={fighter.fighterId}
            fighter={fighter}
            selected={selectedFighter?.fighterId === fighter.fighterId}
            onClick={() => {
              setSelectedFighter(fighter);
              setCurrentScreen('home');
            }}
          />
        ))}
      </div>

      <button
        onClick={() => setCurrentScreen('home')}
        className="btn-secondary w-full"
      >
        Back to Arena
      </button>
    </div>
  );

  const renderMatchmakingScreen = () => (
    <div className="space-y-6">
      <MatchLobby
        variant={matchmakingMode}
        onStartBattle={handleStartBattle}
        onCancelMatch={handleBackToHome}
      />
    </div>
  );

  const renderBattleScreen = () => (
    <div className="space-y-6">
      {selectedFighter && (
        <BattleArena
          playerFighter={selectedFighter}
          onBattleEnd={handleBattleEnd}
        />
      )}
    </div>
  );

  const renderResultScreen = () => (
    <div className="space-y-6">
      <div className="glass-card p-6 text-center">
        <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${
          battleResult === 'player' 
            ? 'bg-gradient-to-r from-green-500 to-blue-500' 
            : 'bg-gradient-to-r from-red-500 to-orange-500'
        }`}>
          <span className="text-3xl">
            {battleResult === 'player' ? '🏆' : '💀'}
          </span>
        </div>
        
        <h1 className="text-2xl font-bold mb-2">
          {battleResult === 'player' ? 'Victory!' : 'Defeat!'}
        </h1>
        
        <p className="text-gray-400 mb-6">
          {battleResult === 'player' 
            ? 'You have proven your worth in the arena!' 
            : 'Better luck next time, warrior.'}
        </p>

        {/* Rewards */}
        <div className="glass-card p-4 mb-6">
          <h3 className="font-bold mb-3">Battle Rewards</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Tokens Earned:</span>
              <span className="text-yellow-400">
                +{battleResult === 'player' ? '100' : '25'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>XP Gained:</span>
              <span className="text-blue-400">+50</span>
            </div>
            {battleResult === 'player' && (
              <div className="flex justify-between">
                <span>Ranking:</span>
                <span className="text-green-400">+15</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleBackToHome}
            className="btn-primary w-full"
          >
            Return to Arena
          </button>
          <button
            onClick={() => handleStartMatchmaking('casual')}
            className="btn-secondary w-full"
          >
            Battle Again
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <AppShell>
      {currentScreen === 'home' && renderHomeScreen()}
      {currentScreen === 'fighters' && renderFightersScreen()}
      {currentScreen === 'matchmaking' && renderMatchmakingScreen()}
      {currentScreen === 'battle' && renderBattleScreen()}
      {currentScreen === 'result' && renderResultScreen()}
    </AppShell>
  );
}
