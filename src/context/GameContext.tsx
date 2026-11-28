import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import { GameState, GameAction, MissionId } from '../types';
import { gameReducer, createInitialState } from './GameReducer';
import { loadState, saveState } from '../services/storage';

interface GameContextValue {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  getMissionProgress: (id: MissionId) => GameState['missions'][MissionId];
  completedMissionCount: number;
  totalConceptCount: number;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, null, () => {
    return loadState();
  });

  // Debounced save
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      saveState(state);
    }, 300);
    return () => clearTimeout(saveTimer.current);
  }, [state]);

  const getMissionProgress = useCallback(
    (id: MissionId) => state.missions[id],
    [state.missions]
  );

  const completedMissionCount = Object.values(state.missions).filter(
    (m) => m.status === 'COMPLETED'
  ).length;

  const totalConceptCount = state.discoveredConcepts.length;

  return (
    <GameContext.Provider
      value={{ state, dispatch, getMissionProgress, completedMissionCount, totalConceptCount }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
