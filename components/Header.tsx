'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Coins, Zap } from 'lucide-react';

export function Header() {
  return (
    <header className="glass-card mx-4 mt-4 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-2xl font-bold text-glow">
            Faith Fighters
          </div>
          <div className="text-sm text-gray-400">Arena</div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Token Balance */}
          <div className="flex items-center space-x-2 glass-card px-3 py-2">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium">2,150</span>
          </div>

          {/* Energy */}
          <div className="flex items-center space-x-2 glass-card px-3 py-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium">100/100</span>
          </div>

          {/* Wallet Connection */}
          <Wallet>
            <ConnectWallet className="btn-primary">
              <Avatar className="w-6 h-6" />
              <Name className="text-sm" />
            </ConnectWallet>
          </Wallet>
        </div>
      </div>
    </header>
  );
}
