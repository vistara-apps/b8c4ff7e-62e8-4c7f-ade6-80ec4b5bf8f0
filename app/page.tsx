'use client';

import { useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/AppShell';
import { ConnectWallet } from '@/components/ConnectWallet';
import { FighterCard } from '@/components/FighterCard';
import { BattleArena } from '@/components/BattleArena';
import { Shop } from '@/components/Shop';
import { Leaderboard } from '@/components/Leaderboard';
import { useGameStore, useCurrentScreen, useSelectedFighter, useUserFighters } from '@/lib/store';
import { generateMockFighter } from '@/lib/utils';
import { Coins, Trophy, ShoppingCart, Swords, Users, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const currentScreen = useCurrentScreen();
  const selectedFighter = useSelectedFighter();
  const userFighters = useUserFighters();
  const { 
    setCurrentScreen, 
    setSelectedFighter, 
    addFighter, 
    tokenBalance, 
    addTokens,
    addNotification,
    currentUser,
    setCurrentUser
  } = useGameStore();

  useEffect(() => {
    setFrameReady();
    
    // Initialize demo data
    if (userFighters.length === 0) {
      const mockFighters = [
        generateMockFighter('fighter_1', 'demo_user', 'rare'),
        generateMockFighter('fighter_2', 'demo_user', 'common'),
        generateMockFighter('fighter_3', 'demo_user', 'epic'),
      ];
      
      mockFighters.forEach(fighter => addFighter(fighter));
      setSelectedFighter(mockFighters[0]);
      
      // Add some demo tokens
      addTokens(500);
      
      // Set demo user
      if (!currentUser) {
        setCurrentUser({
          userId: 'demo_user',
          walletAddress: '0x1234...5678',
          ownedFighters: mockFighters.map(f => f.fighterId),
          tokenBalance: 500,
          xp: 1250,
          wins: 12,
          losses: 8,
        });
      }

      // Welcome notification
      addNotification({
        type: 'info',
        title: 'Welcome to Faith Fighters Arena!',
        message: 'Your fighters are ready for battle. Start by exploring the arena!'
      });
    }
  }, [setFrameReady, userFighters.length, addFighter, setSelectedFighter, addTokens, currentUser, setCurrentUser, addNotification]);

  // Screen routing
  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'battle':
        if (!selectedFighter) {
          setCurrentScreen('home');
          return null;
        }
        return <BattleArena playerFighter={selectedFighter} onBattleEnd={() => setCurrentScreen('home')} />;
      
      case 'shop':
        return <Shop />;
      
      case 'leaderboard':
        return <Leaderboard />;
      
      case 'fighters':
        return <FighterManagement />;
      
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AppShell>
      {renderCurrentScreen()}
    </AppShell>
  );
}

function HomeScreen() {
  const { setCurrentScreen, tokenBalance } = useGameStore();
  const selectedFighter = useSelectedFighter();
  const userFighters = useUserFighters();

  const menuItems = [
    {
      id: 'battle',
      title: 'Battle Arena',
      description: 'Fight other players and earn rewards',
      icon: <Swords className="w-8 h-8" />,
      color: 'from-red-500 to-orange-500',
      disabled: !selectedFighter,
    },
    {
      id: 'fighters',
      title: 'My Fighters',
      description: 'Manage and upgrade your fighters',
      icon: <Users className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      disabled: false,
    },
    {
      id: 'shop',
      title: 'Fighter Shop',
      description: 'Acquire new fighters and items',
      icon: <ShoppingCart className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
      disabled: false,
    },
    {
      id: 'leaderboard',
      title: 'Leaderboard',
      description: 'See top fighters and rankings',
      icon: <Trophy className="w-8 h-8" />,
      color: 'from-yellow-500 to-orange-500',
      disabled: false,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-glow mb-2"
        >
          Faith Fighters Arena
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-300"
        >
          Own, Train, and Battle Your NFT Fighters on Base
        </motion.p>
      </div>

      {/* Wallet & Stats */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <ConnectWallet />
        
        <div className="glass-card p-3 flex items-center space-x-2">
          <Coins className="w-5 h-5 text-yellow-400" />
          <span className="font-bold">{tokenBalance}</span>
          <span className="text-sm text-gray-400">tokens</span>
        </div>
      </div>

      {/* Selected Fighter */}
      {selectedFighter && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-bold text-white mb-4 text-center">Active Fighter</h2>
          <div className="flex justify-center">
            <FighterCard
              fighter={selectedFighter}
              selected={true}
              onClick={() => setCurrentScreen('fighters')}
            />
          </div>
        </motion.div>
      )}

      {/* Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !item.disabled && setCurrentScreen(item.id as any)}
            disabled={item.disabled}
            className={`glass-card p-6 text-left hover:bg-opacity-15 transition-all duration-200 ${
              item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${item.color}`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
                {item.disabled && (
                  <p className="text-xs text-red-400 mt-1">Select a fighter first</p>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="glass-card p-4">
        <h3 className="font-bold mb-3 text-center">Arena Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-400">{userFighters.length}</div>
            <div className="text-sm text-gray-400">Fighters</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">12</div>
            <div className="text-sm text-gray-400">Wins</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-400">1250</div>
            <div className="text-sm text-gray-400">Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FighterManagement() {
  const { setCurrentScreen, setSelectedFighter } = useGameStore();
  const userFighters = useUserFighters();
  const selectedFighter = useSelectedFighter();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">My Fighters</h1>
          <p className="text-gray-400">Manage and upgrade your fighters</p>
        </div>
        
        <button
          onClick={() => setCurrentScreen('home')}
          className="btn-secondary flex items-center space-x-2"
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {userFighters.map((fighter) => (
          <FighterCard
            key={fighter.fighterId}
            fighter={fighter}
            selected={selectedFighter?.fighterId === fighter.fighterId}
            onClick={() => setSelectedFighter(fighter)}
          />
        ))}
      </div>

      {userFighters.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">You don't have any fighters yet.</p>
          <button
            onClick={() => setCurrentScreen('shop')}
            className="btn-primary"
          >
            Visit Shop
          </button>
        </div>
      )}
    </div>
  );
}


