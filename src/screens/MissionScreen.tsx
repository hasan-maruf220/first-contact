import { useParams, useNavigate } from 'react-router-dom';
import { MissionId } from '../types';
import { missions } from '../data/missions';
import NavHeader from '../components/common/NavHeader';
import StarfieldBackground from '../components/common/StarfieldBackground';
import MissionEngine from '../components/mission/MissionEngine';

const VALID_IDS: MissionId[] = ['economy', 'communication', 'daily-life'];

export default function MissionScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const isValid = id && VALID_IDS.includes(id as MissionId);
  if (!isValid) {
    return (
      <div className="min-h-screen flex flex-col">
        <StarfieldBackground />
        <NavHeader backTo="/explorer" backLabel="Explorer" />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="glass-panel p-8 text-center space-y-4 max-w-md">
            <h1 className="font-heading font-bold text-xl text-fc-text">Mission Not Found</h1>
            <p className="text-sm text-fc-text-secondary">
              That civilization module does not exist. Return to the explorer to choose a valid mission.
            </p>
            <button onClick={() => navigate('/explorer')} className="btn-primary text-sm">
              Back to Explorer
            </button>
          </div>
        </main>
      </div>
    );
  }

  const missionId = id as MissionId;
  const mission = missions[missionId];

  return (
    <div className="min-h-screen flex flex-col">
      <StarfieldBackground />
      <NavHeader backTo="/explorer" backLabel="Explorer" title={mission.title} />
      <main className="flex-1">
        <MissionEngine
          mission={mission}
          onComplete={() => navigate(`/mission/${missionId}/summary`)}
        />
      </main>
    </div>
  );
}
