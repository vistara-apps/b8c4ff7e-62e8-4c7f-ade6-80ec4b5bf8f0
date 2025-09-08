'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Coins, Star, Zap, Shield, Heart, Wind } from 'lucide-react';
import { useGameStore } from '@/lib/store';
import { useFighterNFT, useGameToken } from '@/lib/hooks/useContracts';
import { generateMockFighter } from '@/lib/utils';
import { FIGHTER_ELEMENTS } from '@/lib/constants';
import { LoadingSpinner } from './ui/LoadingSpinner';

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'fighter' | 'upgrade' | 'cosmetic';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  element?: string;
  icon: React.ReactNode;
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'basic-fighter',
    name: 'Basic Fighter Pack',
    description: 'Get a random common fighter with basic stats',
    price: 100,
    type: 'fighter',
    rarity: 'common',
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: 'rare-fighter',
    name: 'Rare Fighter Pack',
    description: 'Get a rare fighter with enhanced abilities',
    price: 250,
    type: 'fighter',
    rarity: 'rare',
    icon: <Star className="w-6 h-6" />,
  },
  {
    id: 'epic-fighter',
    name: 'Epic Fighter Pack',
    description: 'Get an epic fighter with powerful abilities',
    price: 500,
    type: 'fighter',
    rarity: 'epic',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: 'legendary-fighter',
    name: 'Legendary Fighter Pack',
    description: 'Get a legendary fighter with ultimate power',
    price: 1000,
    type: 'fighter',
    rarity: 'legendary',
    icon: <Heart className="w-6 h-6 text-red-400" />,
  },
  {
    id: 'stat-boost',
    name: 'Stat Boost Potion',
    description: 'Permanently increase a fighter\'s stats',
    price: 50,
    type: 'upgrade',
    rarity: 'common',
    icon: <Wind className="w-6 h-6" />,
  },
];

const rarityColors = {
  common: 'from-gray-500 to-gray-600',
  rare: 'from-blue-500 to-blue-600',
  epic: 'from-purple-500 to-purple-600',
  legendary: 'from-yellow-500 to-orange-500',
};

export function Shop() {
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [purchaseLoading, setPurchaseLoading] = useState<string | null>(null);
  
  const { 
    tokenBalance, 
    spendTokens, 
    addFighter, 
    addNotification,
    setCurrentScreen 
  } = useGameStore();
  
  const { mintFighter, isPending: mintPending } = useFighterNFT();
  const { tokenBalance: contractBalance } = useGameToken();

  const handlePurchase = async (item: ShopItem) => {
    if (tokenBalance < item.price) {
      addNotification({
        type: 'error',
        title: 'Insufficient Funds',
        message: `You need ${item.price} tokens to purchase this item.`
      });
      return;
    }

    setPurchaseLoading(item.id);

    try {
      if (item.type === 'fighter') {
        // For demo purposes, we'll create a mock fighter
        // In production, this would mint an actual NFT
        const success = spendTokens(item.price);
        
        if (success) {
          // Generate fighter based on rarity
          const newFighter = generateMockFighter(
            `fighter_${Date.now()}`,
            'current_user',
            item.rarity
          );
          
          addFighter(newFighter);
          
          addNotification({
            type: 'success',
            title: 'Fighter Acquired!',
            message: `You've acquired a new ${item.rarity} fighter: ${newFighter.name}!`
          });

          // In production, also mint the NFT
          // await mintFighter();
        }
      } else if (item.type === 'upgrade') {
        const success = spendTokens(item.price);
        
        if (success) {
          addNotification({
            type: 'success',
            title: 'Item Purchased!',
            message: `You've purchased ${item.name}. Check your inventory!`
          });
        }
      }
    } catch (error) {
      console.error('Purchase error:', error);
      addNotification({
        type: 'error',
        title: 'Purchase Failed',
        message: 'There was an error processing your purchase.'
      });
    } finally {
      setPurchaseLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-glow">Fighter Shop</h1>
          <p className="text-gray-400">Acquire new fighters and upgrades</p>
        </div>
        
        <div className="glass-card p-3 flex items-center space-x-2">
          <Coins className="w-5 h-5 text-yellow-400" />
          <span className="font-bold">{tokenBalance}</span>
          <span className="text-sm text-gray-400">tokens</span>
        </div>
      </div>

      {/* Shop Items Grid */}
      <div className="grid gap-4">
        {SHOP_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glass-card p-4 cursor-pointer hover:bg-opacity-15 transition-all duration-200"
            onClick={() => setSelectedItem(item)}
          >
            <div className="flex items-center space-x-4">
              {/* Item Icon */}
              <div className={`p-3 rounded-lg bg-gradient-to-r ${rarityColors[item.rarity]}`}>
                {item.icon}
              </div>
              
              {/* Item Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full bg-gradient-to-r ${rarityColors[item.rarity]} text-white`}>
                    {item.rarity}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-2">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Coins className="w-4 h-4 text-yellow-400" />
                    <span className="font-bold text-yellow-400">{item.price}</span>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePurchase(item);
                    }}
                    disabled={tokenBalance < item.price || purchaseLoading === item.id}
                    className="btn-primary px-4 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {purchaseLoading === item.id ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Buy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Featured Elements */}
      <div className="glass-card p-4">
        <h3 className="font-bold mb-3">Fighter Elements</h3>
        <div className="grid grid-cols-3 gap-3">
          {FIGHTER_ELEMENTS.map((element) => (
            <div key={element.id} className="text-center p-3 glass-card">
              <div className="text-2xl mb-1">{element.emoji}</div>
              <div className={`text-sm font-medium ${element.color}`}>
                {element.name}
              </div>
            </div>
          ))}
        </div>
      </div>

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
