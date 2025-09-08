'use client';

import { useState } from 'react';
import { Wallet, ExternalLink, Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/store';
import { formatAddress } from '@/lib/utils';

export function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const { addNotification } = useGameStore();

  const handleConnect = async () => {
    setIsConnecting(true);
    
    try {
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock wallet address
      const mockAddress = '0x1234567890123456789012345678901234567890';
      setWalletAddress(mockAddress);
      setIsConnected(true);
      
      addNotification({
        type: 'success',
        title: 'Wallet Connected!',
        message: 'Successfully connected to Base network'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Connection Failed',
        message: 'Failed to connect wallet. Please try again.'
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress('');
    addNotification({
      type: 'info',
      title: 'Wallet Disconnected',
      message: 'Your wallet has been disconnected'
    });
  };

  const copyAddress = async () => {
    if (walletAddress) {
      await navigator.clipboard.writeText(walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      
      addNotification({
        type: 'success',
        title: 'Address Copied',
        message: 'Wallet address copied to clipboard'
      });
    }
  };

  if (isConnected) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-3 flex items-center space-x-3"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
          <Wallet className="w-4 h-4 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-white">
            {formatAddress(walletAddress)}
          </div>
          <div className="text-xs text-green-400">Connected to Base</div>
        </div>

        <div className="flex items-center space-x-1">
          <button
            onClick={copyAddress}
            className="p-1 hover:bg-white/10 rounded transition-colors"
            title="Copy address"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400" />
            )}
          </button>
          
          <button
            onClick={handleDisconnect}
            className="text-xs text-red-400 hover:text-red-300 px-2 py-1 hover:bg-red-400/10 rounded transition-colors"
          >
            Disconnect
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleConnect}
      disabled={isConnecting}
      className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isConnecting ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          <span>Connecting...</span>
        </>
      ) : (
        <>
          <Wallet className="w-4 h-4" />
          <span>Connect Wallet</span>
          <ExternalLink className="w-3 h-3 opacity-60" />
        </>
      )}
    </motion.button>
  );
}
