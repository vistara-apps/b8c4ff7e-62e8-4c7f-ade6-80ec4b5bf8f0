'use client';

import { useState } from 'react';
import { Home, Sword, Users, Settings2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'battle', label: 'Battle', icon: Sword },
  { id: 'fighters', label: 'Fighters', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

export function Navigation() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-card mx-4 mb-4 p-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'flex flex-col items-center space-y-1 px-4 py-2 rounded-lg transition-all duration-200',
                isActive 
                  ? 'bg-purple-600 bg-opacity-30 text-purple-300' 
                  : 'text-gray-400 hover:text-white hover:bg-white hover:bg-opacity-5'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
