'use client';

import { useState, useEffect } from 'react';
import { Match } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Clock, Users, Trophy } from 'lucide-react';

interface MatchLobbyProps {
  variant?: 'waiting' | 'ready';
  onStartBattle?: () => void;
  onCancelMatch?: () => void;
}

export function MatchLobby({ 
  variant = 'waiting', 
  onStartBattle,
  onCancelMatch 
}: MatchLobbyProps) {
  const [countdown, setCountdown] = useState(5);
  const [isSearching, setIsSearching] = useState(variant === 'waiting');

  useEffect(() => {
    if (variant === 'ready' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (variant === 'ready' && countdown === 0) {
      onStartBattle?.();
    }
  }, [variant, countdown, onStartBattle]);

  useEffect(() => {
    if (variant === 'waiting') {
      // Simulate finding a match after 3-8 seconds
      const timer = setTimeout(() => {
        setIsSearching(false);
      }, Math.random() * 5000 + 3000);
      return () => clearTimeout(timer);
    }
  }, [variant]);

  if (variant === 'waiting') {
    return (
      <div className="glass-card p-6 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center animate-pulse-glow">
            <Users className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold mb-2">Finding Opponent...</h2>
          <p className="text-gray-400">Searching for a worthy challenger</p>
        </div>

        <div className="mb-6">
          <div className="flex justify-center space-x-2 mb-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-3 h-3 rounded-full bg-purple-500',
                  'animate-bounce'
                )}
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <div className="text-sm text-gray-400">
            Average wait time: 30 seconds
          </div>
        </div>

        <button
          onClick={onCancelMatch}
          className="btn-secondary w-full"
        >
          Cancel Search
        </button>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 text-center">
      <div className="mb-6">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-bold mb-2">Match Found!</h2>
        <p className="text-gray-400">Prepare for battle</p>
      </div>

      <div className="mb-6">
        <div className="text-4xl font-bold text-green-400 mb-2">
          {countdown}
        </div>
        <div className="text-sm text-gray-400">
          Battle starts in...
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass-card p-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center">
            <span className="text-lg">⚔️</span>
          </div>
          <div className="text-sm font-semibold">You</div>
          <div className="text-xs text-gray-400">Level 25</div>
        </div>
        
        <div className="glass-card p-3">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mx-auto mb-2 flex items-center justify-center">
            <span className="text-lg">🛡️</span>
          </div>
          <div className="text-sm font-semibold">Opponent</div>
          <div className="text-xs text-gray-400">Level 23</div>
        </div>
      </div>

      <div className="text-xs text-gray-400">
        Get ready to prove your worth in the arena!
      </div>
    </div>
  );
}
