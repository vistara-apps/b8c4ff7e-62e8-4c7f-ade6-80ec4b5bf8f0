import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Fighter, User, Match, GameState, Notification } from './types';

interface GameStore extends GameState {
  // User actions
  setCurrentUser: (user: User | null) => void;
  updateUserStats: (stats: Partial<User>) => void;
  
  // Fighter actions
  setSelectedFighter: (fighter: Fighter | null) => void;
  addFighter: (fighter: Fighter) => void;
  updateFighter: (fighterId: string, updates: Partial<Fighter>) => void;
  removeFighter: (fighterId: string) => void;
  
  // Match actions
  setCurrentMatch: (match: Match | null) => void;
  setIsInBattle: (inBattle: boolean) => void;
  setMatchmaking: (matchmaking: boolean) => void;
  
  // Game state
  userFighters: Fighter[];
  tokenBalance: number;
  setTokenBalance: (balance: number) => void;
  addTokens: (amount: number) => void;
  spendTokens: (amount: number) => boolean;
  
  // UI state
  currentScreen: 'home' | 'fighters' | 'matchmaking' | 'battle' | 'result' | 'shop' | 'leaderboard';
  setCurrentScreen: (screen: GameStore['currentScreen']) => void;
  
  // Battle state
  battleResult: 'player' | 'opponent' | null;
  setBattleResult: (result: 'player' | 'opponent' | null) => void;
  
  // Notifications
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    title: string;
    message: string;
    timestamp: number;
  }>;
  addNotification: (notification: Omit<GameStore['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  
  // Reset functions
  resetGame: () => void;
}

interface InitialGameState {
  currentUser: User | null;
  selectedFighter: Fighter | null;
  currentMatch: Match | null;
  isInBattle: boolean;
  matchmaking: boolean;
  userFighters: Fighter[];
  tokenBalance: number;
  currentScreen: 'home' | 'fighters' | 'battle' | 'shop' | 'leaderboard';
  battleResult: 'player' | 'opponent' | null;
  notifications: Notification[];
}

const initialState: InitialGameState = {
  currentUser: null,
  selectedFighter: null,
  currentMatch: null,
  isInBattle: false,
  matchmaking: false,
  userFighters: [],
  tokenBalance: 0,
  currentScreen: 'home',
  battleResult: null,
  notifications: [],
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // User actions
      setCurrentUser: (user) => set({ currentUser: user }),
      updateUserStats: (stats) => set((state) => ({
        currentUser: state.currentUser ? { ...state.currentUser, ...stats } : null
      })),
      
      // Fighter actions
      setSelectedFighter: (fighter) => set({ selectedFighter: fighter }),
      addFighter: (fighter) => set((state) => ({
        userFighters: [...state.userFighters, fighter]
      })),
      updateFighter: (fighterId, updates) => set((state) => ({
        userFighters: state.userFighters.map(fighter =>
          fighter.fighterId === fighterId ? { ...fighter, ...updates } : fighter
        ),
        selectedFighter: state.selectedFighter?.fighterId === fighterId
          ? { ...state.selectedFighter, ...updates }
          : state.selectedFighter
      })),
      removeFighter: (fighterId) => set((state) => ({
        userFighters: state.userFighters.filter(fighter => fighter.fighterId !== fighterId),
        selectedFighter: state.selectedFighter?.fighterId === fighterId ? null : state.selectedFighter
      })),
      
      // Match actions
      setCurrentMatch: (match) => set({ currentMatch: match }),
      setIsInBattle: (inBattle) => set({ isInBattle: inBattle }),
      setMatchmaking: (matchmaking) => set({ matchmaking }),
      
      // Token management
      setTokenBalance: (balance) => set({ tokenBalance: balance }),
      addTokens: (amount) => set((state) => ({ tokenBalance: state.tokenBalance + amount })),
      spendTokens: (amount) => {
        const state = get();
        if (state.tokenBalance >= amount) {
          set({ tokenBalance: state.tokenBalance - amount });
          return true;
        }
        return false;
      },
      
      // UI state
      setCurrentScreen: (screen) => set({ currentScreen: screen }),
      setBattleResult: (result) => set({ battleResult: result }),
      
      // Notifications
      addNotification: (notification) => {
        const id = Math.random().toString(36).substr(2, 9);
        const timestamp = Date.now();
        set((state) => ({
          notifications: [...state.notifications, { ...notification, id, timestamp }]
        }));
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
          get().removeNotification(id);
        }, 5000);
      },
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
      
      // Reset
      resetGame: () => set(initialState),
    }),
    {
      name: 'faith-fighters-game-store',
      partialize: (state) => ({
        currentUser: state.currentUser,
        userFighters: state.userFighters,
        tokenBalance: state.tokenBalance,
        selectedFighter: state.selectedFighter,
      }),
    }
  )
);

// Selectors for better performance
export const useCurrentUser = () => useGameStore((state) => state.currentUser);
export const useSelectedFighter = () => useGameStore((state) => state.selectedFighter);
export const useUserFighters = () => useGameStore((state) => state.userFighters);
export const useTokenBalance = () => useGameStore((state) => state.tokenBalance);
export const useCurrentScreen = () => useGameStore((state) => state.currentScreen);
export const useNotifications = () => useGameStore((state) => state.notifications);
