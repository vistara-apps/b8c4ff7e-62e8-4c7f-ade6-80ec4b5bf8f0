import React from 'react';
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { useAccount } from 'wagmi';
import { toast } from 'react-hot-toast';
import { 
  CONTRACT_ADDRESSES, 
  FIGHTER_NFT_ABI, 
  GAME_TOKEN_ABI, 
  BATTLE_ARENA_ABI,
  ContractFighterStats,
  ContractFighterMetadata,
  ContractPlayerStats
} from '../contracts';
import { useGameStore } from '../store';

// Fighter NFT Contract Hooks
export function useFighterNFT() {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });
  const addNotification = useGameStore((state) => state.addNotification);

  // Read user's fighter balance
  const { data: fighterBalance } = useReadContract({
    address: CONTRACT_ADDRESSES.FIGHTER_NFT,
    abi: FIGHTER_NFT_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  // Get fighter stats
  const getFighterStats = (tokenId: bigint) => {
    return useReadContract({
      address: CONTRACT_ADDRESSES.FIGHTER_NFT,
      abi: FIGHTER_NFT_ABI,
      functionName: 'getFighterStats',
      args: [tokenId],
    });
  };

  // Get fighter metadata
  const getFighterMetadata = (tokenId: bigint) => {
    return useReadContract({
      address: CONTRACT_ADDRESSES.FIGHTER_NFT,
      abi: FIGHTER_NFT_ABI,
      functionName: 'getFighterMetadata',
      args: [tokenId],
    });
  };

  // Mint new fighter
  const mintFighter = async () => {
    if (!address) {
      toast.error('Please connect your wallet');
      return;
    }

    try {
      await writeContract({
        address: CONTRACT_ADDRESSES.FIGHTER_NFT,
        abi: FIGHTER_NFT_ABI,
        functionName: 'safeMint',
        args: [address],
      });
      
      addNotification({
        type: 'info',
        title: 'Minting Fighter',
        message: 'Your new fighter is being minted...'
      });
    } catch (error) {
      console.error('Error minting fighter:', error);
      toast.error('Failed to mint fighter');
    }
  };

  // Upgrade fighter stat
  const upgradeFighterStat = async (tokenId: bigint, statType: number, amount: bigint) => {
    if (!address) {
      toast.error('Please connect your wallet');
      return;
    }

    try {
      await writeContract({
        address: CONTRACT_ADDRESSES.FIGHTER_NFT,
        abi: FIGHTER_NFT_ABI,
        functionName: 'upgradeStat',
        args: [tokenId, statType, amount],
      });
      
      addNotification({
        type: 'info',
        title: 'Upgrading Fighter',
        message: 'Your fighter is being upgraded...'
      });
    } catch (error) {
      console.error('Error upgrading fighter:', error);
      toast.error('Failed to upgrade fighter');
    }
  };

  return {
    fighterBalance: fighterBalance as bigint | undefined,
    getFighterStats,
    getFighterMetadata,
    mintFighter,
    upgradeFighterStat,
    isPending: isPending || isConfirming,
    isSuccess,
  };
}

// Game Token Contract Hooks
export function useGameToken() {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });
  const { setTokenBalance, addNotification } = useGameStore();

  // Read user's token balance
  const { data: tokenBalance, refetch: refetchBalance } = useReadContract({
    address: CONTRACT_ADDRESSES.GAME_TOKEN,
    abi: GAME_TOKEN_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  // Update store when balance changes
  React.useEffect(() => {
    if (tokenBalance) {
      setTokenBalance(Number(tokenBalance));
    }
  }, [tokenBalance, setTokenBalance]);

  // Transfer tokens
  const transferTokens = async (to: string, amount: bigint) => {
    if (!address) {
      toast.error('Please connect your wallet');
      return;
    }

    try {
      await writeContract({
        address: CONTRACT_ADDRESSES.GAME_TOKEN,
        abi: GAME_TOKEN_ABI,
        functionName: 'transfer',
        args: [to as `0x${string}`, amount],
      });
      
      addNotification({
        type: 'info',
        title: 'Transferring Tokens',
        message: 'Your tokens are being transferred...'
      });
    } catch (error) {
      console.error('Error transferring tokens:', error);
      toast.error('Failed to transfer tokens');
    }
  };

  return {
    tokenBalance: tokenBalance as bigint | undefined,
    transferTokens,
    refetchBalance,
    isPending: isPending || isConfirming,
    isSuccess,
  };
}

// Battle Arena Contract Hooks
export function useBattleArena() {
  const { address } = useAccount();
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });
  const addNotification = useGameStore((state) => state.addNotification);

  // Get player stats
  const { data: playerStats } = useReadContract({
    address: CONTRACT_ADDRESSES.BATTLE_ARENA,
    abi: BATTLE_ARENA_ABI,
    functionName: 'getPlayerStats',
    args: address ? [address] : undefined,
    query: { enabled: !!address }
  });

  // Create battle
  const createBattle = async (fighter1Id: bigint, fighter2Id: bigint, arenaMode: number) => {
    if (!address) {
      toast.error('Please connect your wallet');
      return;
    }

    try {
      await writeContract({
        address: CONTRACT_ADDRESSES.BATTLE_ARENA,
        abi: BATTLE_ARENA_ABI,
        functionName: 'createBattle',
        args: [fighter1Id, fighter2Id, arenaMode],
      });
      
      addNotification({
        type: 'info',
        title: 'Creating Battle',
        message: 'Your battle is being created...'
      });
    } catch (error) {
      console.error('Error creating battle:', error);
      toast.error('Failed to create battle');
    }
  };

  // Complete battle
  const completeBattle = async (battleId: bigint, winnerId: bigint) => {
    if (!address) {
      toast.error('Please connect your wallet');
      return;
    }

    try {
      await writeContract({
        address: CONTRACT_ADDRESSES.BATTLE_ARENA,
        abi: BATTLE_ARENA_ABI,
        functionName: 'completeBattle',
        args: [battleId, winnerId],
      });
      
      addNotification({
        type: 'info',
        title: 'Completing Battle',
        message: 'Battle result is being recorded...'
      });
    } catch (error) {
      console.error('Error completing battle:', error);
      toast.error('Failed to complete battle');
    }
  };

  return {
    playerStats: playerStats as ContractPlayerStats | undefined,
    createBattle,
    completeBattle,
    isPending: isPending || isConfirming,
    isSuccess,
  };
}

// Combined hook for all contract interactions
export function useGameContracts() {
  const fighterNFT = useFighterNFT();
  const gameToken = useGameToken();
  const battleArena = useBattleArena();

  return {
    fighterNFT,
    gameToken,
    battleArena,
    isLoading: fighterNFT.isPending || gameToken.isPending || battleArena.isPending,
  };
}
