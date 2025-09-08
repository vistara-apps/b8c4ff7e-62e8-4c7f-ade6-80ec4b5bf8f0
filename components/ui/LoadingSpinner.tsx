'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export function LoadingSpinner({ size = 'md', text, className = '' }: LoadingSpinnerProps) {
  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <Loader2 className={`${sizeMap[size]} text-purple-400`} />
      </motion.div>
      {text && (
        <span className="text-sm text-gray-300">{text}</span>
      )}
    </div>
  );
}

export function LoadingOverlay({ text = 'Loading...' }: { text?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <div className="glass-card p-8 text-center">
        <LoadingSpinner size="lg" text={text} />
      </div>
    </motion.div>
  );
}

export function LoadingCard({ text = 'Loading...', className = '' }: { text?: string; className?: string }) {
  return (
    <div className={`glass-card p-6 text-center ${className}`}>
      <LoadingSpinner size="lg" text={text} />
    </div>
  );
}
