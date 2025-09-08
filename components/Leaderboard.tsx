'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, Sword, TrendingUp, Users } from 'lucide-react';
import { useGameStore } from '@/lib/store';
import { useBattleArena } from '@/lib/hooks/useContracts';
import { LoadingCard } from './ui/LoadingSpinner';

interface LeaderboardEntry {
  rank: number;
  address: string;
  displayName: string;
  wins: number;
  losses: number;
  totalBattles: number;
  winRate: number;
  ranking: number;
  avatar?: string;
}

// Mock leaderboard data for demo
const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    address: '0x1234...5678',
    displayName: 'DragonSlayer',
    wins: 127,
    losses: 23,
    totalBattles: 150,
    winRate: 84.7,
    ranking: 2450,
    avatar: '🐉',
  },
  {
    rank: 2,
    address: '0x2345...6789',
    displayName: 'ShadowWarrior',
    wins: 98,
    losses: 32,
    totalBattles: 130,
    winRate: 75.4,
    ranking: 2280,
    avatar: '🥷',
  },
  {
    rank: 3,
    address: '0x3456...7890',
    displayName: 'FireMage',
    wins: 89,
    losses: 41,
    totalBattles: 130,
    winRate: 68.5,
    ranking: 2150,
    avatar: '🔥',
  },
  {
    rank: 4,
    address: '0x4567...8901',
    displayName: 'IceQueen',
    wins: 76,
    losses: 34,
    totalBattles: 110,
    winRate: 69.1,
    ranking: 2050,
    avatar: '❄️',
  },
  {
    rank: 5,
    address: '0x5678...9012',
    displayName: 'ThunderGod',
    wins: 65,
    losses: 25,
    totalBattles: 90,
    winRate: 72.2,
    ranking: 1980,
    avatar: '⚡',
  },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-yellow-400" />;
    case 2:
      return <Medal className="w-6 h-6 text-gray-300" />;
    case 3:
      return <Medal className="w-6 h-6 text-orange-400" />;
    default:
      return <Trophy className="w-5 h-5 text-gray-400" />;
  }
};

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return 'from-yellow-500 to-orange-500';
    case 2:
      return 'from-gray-400 to-gray-500';
    case 3:
      return 'from-orange-500 to-red-500';
    default:
      return 'from-purple-500 to-blue-500';
  }
};

export function Leaderboard() {
  const [selectedTab, setSelectedTab] = useState<'global' | 'weekly' | 'friends'>('global');
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  
  const { setCurrentScreen, currentUser } = useGameStore();
  const { playerStats } = useBattleArena();

  useEffect(() => {
    // Simulate loading leaderboard data
    const loadLeaderboard = async () => {
      setLoading(true);
      
      // In production, this would fetch from the smart contract or API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLeaderboardData(MOCK_LEADERBOARD);
      setLoading(false);
    };

    loadLeaderboard();
  }, [selectedTab]);

  const tabs = [
    { id: 'global', name: 'Global', icon: <Users className="w-4 h-4" /> },
    { id: 'weekly', name: 'Weekly', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'friends', name: 'Friends', icon: <Sword className="w-4 h-4" /> },
  ];

  if (loading) {
    return <LoadingCard text="Loading leaderboard..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-glow mb-2">Leaderboard</h1>
        <p className="text-gray-400">See how you rank against other fighters</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 glass-card p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-all duration-200 ${
              selectedTab === tab.id
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white hover:bg-opacity-5'
            }`}
          >
            {tab.icon}
            <span className="text-sm font-medium">{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {leaderboardData.slice(0, 3).map((entry, index) => (
          <motion.div
            key={entry.address}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card p-4 text-center relative overflow-hidden ${
              index === 0 ? 'order-2' : index === 1 ? 'order-1' : 'order-3'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${getRankColor(entry.rank)} opacity-10`} />
            
            <div className="relative z-10">
              <div className="flex justify-center mb-2">
                {getRankIcon(entry.rank)}
              </div>
              
              <div className="text-2xl mb-1">{entry.avatar}</div>
              <h3 className="font-bold text-sm mb-1">{entry.displayName}</h3>
              <p className="text-xs text-gray-400 mb-2">
                {entry.address.slice(0, 6)}...{entry.address.slice(-4)}
              </p>
              
              <div className="space-y-1">
                <div className="text-lg font-bold text-green-400">{entry.wins}W</div>
                <div className="text-xs text-gray-400">{entry.winRate}% WR</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full Leaderboard */}
      <div className="space-y-2">
        {leaderboardData.map((entry, index) => (
          <motion.div
            key={entry.address}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card p-4 hover:bg-opacity-15 transition-all duration-200"
          >
            <div className="flex items-center space-x-4">
              {/* Rank */}
              <div className="flex items-center justify-center w-8 h-8">
                {entry.rank <= 3 ? (
                  getRankIcon(entry.rank)
                ) : (
                  <span className="text-sm font-bold text-gray-400">#{entry.rank}</span>
                )}
              </div>
              
              {/* Avatar & Name */}
              <div className="flex items-center space-x-3 flex-1">
                <div className="text-2xl">{entry.avatar}</div>
                <div>
                  <h3 className="font-bold">{entry.displayName}</h3>
                  <p className="text-xs text-gray-400">
                    {entry.address.slice(0, 8)}...{entry.address.slice(-6)}
                  </p>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-sm font-bold text-green-400">{entry.wins}</div>
                  <div className="text-xs text-gray-400">Wins</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-red-400">{entry.losses}</div>
                  <div className="text-xs text-gray-400">Losses</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-blue-400">{entry.winRate}%</div>
                  <div className="text-xs text-gray-400">Win Rate</div>
                </div>
              </div>
              
              {/* Ranking Points */}
              <div className="text-right">
                <div className="text-lg font-bold text-purple-400">{entry.ranking}</div>
                <div className="text-xs text-gray-400">Rating</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Your Rank (if not in top list) */}
      {currentUser && (
        <div className="glass-card p-4 border border-purple-500 border-opacity-50">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-8 h-8">
              <span className="text-sm font-bold text-purple-400">#42</span>
            </div>
            
            <div className="flex items-center space-x-3 flex-1">
              <div className="text-2xl">⚔️</div>
              <div>
                <h3 className="font-bold text-purple-400">You</h3>
                <p className="text-xs text-gray-400">Your current rank</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-sm font-bold text-green-400">{currentUser.wins}</div>
                <div className="text-xs text-gray-400">Wins</div>
              </div>
              <div>
                <div className="text-sm font-bold text-red-400">{currentUser.losses}</div>
                <div className="text-xs text-gray-400">Losses</div>
              </div>
              <div>
                <div className="text-sm font-bold text-blue-400">
                  {currentUser.wins + currentUser.losses > 0 
                    ? Math.round((currentUser.wins / (currentUser.wins + currentUser.losses)) * 100)
                    : 0}%
                </div>
                <div className="text-xs text-gray-400">Win Rate</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-lg font-bold text-purple-400">1250</div>
              <div className="text-xs text-gray-400">Rating</div>
            </div>
          </div>
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={() => setCurrentScreen('home')}
        className="btn-secondary w-full"
      >
        Back to Arena
      </button>
    </div>
  );
}
