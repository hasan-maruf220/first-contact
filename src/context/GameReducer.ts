import { GameState, GameAction, MissionId } from '../types';

const CURRENT_VERSION = 1;

function createFreshMissionProgress() {
  return {
    status: 'NOT_STARTED' as const,
    currentStepIndex: 0,
    attempts: 0,
    discoveredConcepts: [] as string[],
  };
}

export function createInitialState(): GameState {
  return {
    version: CURRENT_VERSION,
    introCompleted: false,
    missions: {
      economy: createFreshMissionProgress(),
      communication: createFreshMissionProgress(),
      'daily-life': createFreshMissionProgress(),
    },
    discoveredConcepts: [],
    preferences: {
      reducedMotion: false,
    },
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'COMPLETE_INTRO':
      return { ...state, introCompleted: true };

    case 'START_MISSION': {
      const mission = state.missions[action.missionId];
      if (mission.status !== 'NOT_STARTED') return state;
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            status: 'INTRODUCTION',
            currentStepIndex: 0,
            startedAt: Date.now(),
          },
        },
      };
    }

    case 'ADVANCE_STEP': {
      const mission = state.missions[action.missionId];
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            currentStepIndex: mission.currentStepIndex + 1,
          },
        },
      };
    }

    case 'SET_STEP': {
      const mission = state.missions[action.missionId];
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            currentStepIndex: action.stepIndex,
          },
        },
      };
    }

    case 'RECORD_ATTEMPT': {
      const mission = state.missions[action.missionId];
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            attempts: mission.attempts + 1,
          },
        },
      };
    }

    case 'DISCOVER_CONCEPT': {
      const mission = state.missions[action.missionId];
      const alreadyDiscovered = state.discoveredConcepts.some(
        (c) => c.conceptId === action.conceptId
      );
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            discoveredConcepts: mission.discoveredConcepts.includes(action.conceptId)
              ? mission.discoveredConcepts
              : [...mission.discoveredConcepts, action.conceptId],
          },
        },
        discoveredConcepts: alreadyDiscovered
          ? state.discoveredConcepts
          : [
              ...state.discoveredConcepts,
              {
                conceptId: action.conceptId,
                discoveredAt: Date.now(),
                missionId: action.missionId,
              },
            ],
      };
    }

    case 'COMPLETE_MISSION': {
      const mission = state.missions[action.missionId];
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...mission,
            status: 'COMPLETED',
            completedAt: Date.now(),
          },
        },
      };
    }

    case 'REPLAY_MISSION': {
      return {
        ...state,
        missions: {
          ...state.missions,
          [action.missionId]: {
            ...createFreshMissionProgress(),
            status: 'NOT_STARTED',
          },
        },
      };
    }

    case 'RESET_ALL':
      return createInitialState();

    case 'SET_REDUCED_MOTION':
      return {
        ...state,
        preferences: { ...state.preferences, reducedMotion: action.value },
      };

    case 'LOAD_STATE':
      return action.state;

    default:
      return state;
  }
}
