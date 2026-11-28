import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, CheckCircle2, Clock } from 'lucide-react';
import { MissionId } from '../types';
import { missions } from '../data/missions';
import { allConcepts } from '../data/concepts/all-concepts';
import { useGame } from '../context/GameContext';
import { clearState } from '../services/storage';
import NavHeader from '../components/common/NavHeader';
import StarfieldBackground from '../components/common/StarfieldBackground';
import ProgressBar from '../components/common/ProgressBar';
import ConceptCard from '../components/progress/ConceptCard';
import ResetConfirmDialog from '../components/common/ResetConfirmDialog';

const MODULE_ORDER: MissionId[] = ['economy', 'communication', 'daily-life'];

export default function ArchiveScreen() {
  const navigate = useNavigate();
  const { state, dispatch, completedMissionCount, totalConceptCount } = useGame();
  const [showResetDialog, setShowResetDialog] = useState(false);

  const discoveredIds = new Set(state.discoveredConcepts.map((c) => c.conceptId));

  const handleResetConfirm = () => {
    clearState();
    dispatch({ type: 'RESET_ALL' });
    setShowResetDialog(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <StarfieldBackground />
      <NavHeader backTo="/explorer" backLabel="Explorer" title="Knowledge Archive" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Overall Exploration Progress */}
        <section className="glass-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <h1 className="font-heading font-bold text-2xl text-fc-text">Knowledge Archive</h1>
            <p className="text-sm text-fc-text-secondary">
              A record of every human civilization concept Zori has discovered with your guidance.
            </p>
            <div className="pt-2 max-w-md space-y-3">
              <ProgressBar
                value={completedMissionCount}
                max={3}
                label={`Missions Completed (${completedMissionCount}/3)`}
                color="bg-fc-success"
              />
              <ProgressBar
                value={totalConceptCount}
                max={allConcepts.length}
                label={`Concepts Discovered (${totalConceptCount}/${allConcepts.length})`}
                color="bg-fc-accent"
              />
            </div>
          </div>

          <button
            onClick={() => setShowResetDialog(true)}
            className="btn-ghost text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-400/20 flex items-center gap-2 text-sm self-start sm:self-center"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Progress</span>
          </button>
        </section>

        {/* Completed & Active Missions */}
        <section className="space-y-4">
          <h2 className="font-heading font-semibold text-lg text-fc-text">Mission Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MODULE_ORDER.map((id) => {
              const mission = missions[id];
              const progress = state.missions[id];
              const isCompleted = progress.status === 'COMPLETED';

              return (
                <div key={id} className="glass-panel p-4 flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading font-semibold text-fc-text">{mission.title}</h3>
                      <p className="text-xs text-fc-text-secondary mt-0.5">{mission.description}</p>
                    </div>
                    {isCompleted ? (
                      <CheckCircle2 className="w-5 h-5 text-fc-success flex-shrink-0" />
                    ) : (
                      <Clock className="w-5 h-5 text-fc-text-secondary flex-shrink-0" />
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-fc-text-secondary pt-2 border-t border-white/5">
                    <span>
                      {isCompleted && progress.completedAt
                        ? `Completed ${new Date(progress.completedAt).toLocaleDateString()}`
                        : progress.status === 'NOT_STARTED'
                          ? 'Not started'
                          : 'In progress'}
                    </span>
                    <button
                      onClick={() => {
                        if (isCompleted) {
                          dispatch({ type: 'REPLAY_MISSION', missionId: id });
                        }
                        navigate(`/mission/${id}`);
                      }}
                      className="text-fc-accent hover:underline font-medium"
                    >
                      {isCompleted ? 'Replay' : 'Open'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Discovered Concepts */}
        <section className="space-y-4">
          <h2 className="font-heading font-semibold text-lg text-fc-text">
            Discovered Concepts ({totalConceptCount} / {allConcepts.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allConcepts.map((concept) => (
              <ConceptCard
                key={concept.id}
                concept={concept}
                locked={!discoveredIds.has(concept.id)}
              />
            ))}
          </div>
        </section>
      </main>

      <ResetConfirmDialog
        isOpen={showResetDialog}
        onConfirm={handleResetConfirm}
        onCancel={() => setShowResetDialog(false)}
      />
    </div>
  );
}
