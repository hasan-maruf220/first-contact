import { MissionId, MissionStatus } from './mission';
import { ConceptRecord } from './concept';

export interface MissionProgress {
  status: MissionStatus;
  currentStepIndex: number;
  attempts: number;
  discoveredConcepts: string[];
  startedAt?: number;
  completedAt?: number;
}

export interface GameState {
  version: number;
  introCompleted: boolean;
  missions: Record<MissionId, MissionProgress>;
  discoveredConcepts: ConceptRecord[];
  preferences: {
    reducedMotion: boolean;
  };
}

export type GameAction =
  | { type: 'COMPLETE_INTRO' }
  | { type: 'START_MISSION'; missionId: MissionId }
  | { type: 'ADVANCE_STEP'; missionId: MissionId }
  | { type: 'SET_STEP'; missionId: MissionId; stepIndex: number }
  | { type: 'RECORD_ATTEMPT'; missionId: MissionId }
  | { type: 'DISCOVER_CONCEPT'; missionId: MissionId; conceptId: string }
  | { type: 'COMPLETE_MISSION'; missionId: MissionId }
  | { type: 'REPLAY_MISSION'; missionId: MissionId }
  | { type: 'RESET_ALL' }
  | { type: 'SET_REDUCED_MOTION'; value: boolean }
  | { type: 'LOAD_STATE'; state: GameState };
