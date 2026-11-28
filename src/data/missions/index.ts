import { MissionDefinition, MissionId } from '../../types';
import { economyMission } from './economy';
import { communicationMission } from './communication';
import { dailyLifeMission } from './daily-life';

export const missions: Record<MissionId, MissionDefinition> = {
  economy: economyMission,
  communication: communicationMission,
  'daily-life': dailyLifeMission,
};

export function getMission(id: MissionId): MissionDefinition {
  return missions[id];
}
