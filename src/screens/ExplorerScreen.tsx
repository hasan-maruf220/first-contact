import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coins, MessageCircle, Building2, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { MissionId } from '../types';
import { missions } from '../data/missions';
import { useGame } from '../context/GameContext';
import NavHeader from '../components/common/NavHeader';
import StarfieldBackground from '../components/common/StarfieldBackground';
import ZoriCharacter from '../components/character/ZoriCharacter';
import ProgressBar from '../components/common/ProgressBar';

const MODULE_ORDER: MissionId[] = ['economy', 'communication', 'daily-life'];

const moduleIcons: Record<MissionId, React.ComponentType<{ className?: string }>> = {
  economy: Coins,
  communication: MessageCircle,
  'daily-life': Building2,
};

export default function ExplorerScreen() {
  const navigate = useNavigate();
  const { getMissionProgress, completedMissionCount, dispatch } = useGame();

  return (
    <div className="min-h-screen flex flex-col">
      <StarfieldBackground />
      <NavHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Header with Zori */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 flex flex-col sm:flex-row items-center gap-6"
        >
          <ZoriCharacter
            expression={completedMissionCount === 3 ? 'celebrating' : 'happy'}
            size="md"
          />
          <div className="flex-1 text-center sm:text-left space-y-2">
            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fc-text">
              Civilization Explorer
            </h1>
            <p className="text-fc-text-secondary text-sm sm:text-base">
              {completedMissionCount === 3
                ? 'Amazing work, Guide! Zori now understands all three core pillars of human civilization. Feel free to replay any mission or review the Knowledge Archive.'
                : 'Choose any area of human civilization below to guide Zori through. You can explore them in any order!'}
            </p>
            <div className="pt-2 max-w-sm mx-auto sm:mx-0">
              <ProgressBar
                value={completedMissionCount}
                max={3}
                label={`Missions Completed (${completedMissionCount}/3)`}
                color="bg-fc-success"
              />
            </div>
          </div>
        </motion.div>

        {/* Three Primary Civilization Modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODULE_ORDER.map((id, idx) => {
            const mission = missions[id];
            const progress = getMissionProgress(id);
            const Icon = moduleIcons[id];
            const isCompleted = progress.status === 'COMPLETED';
            const isInProgress = progress.status !== 'NOT_STARTED' && !isCompleted;

            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.12 }}
                whileHover={{ y: -6, scale: 1.015 }}
                className={`glass-panel p-6 flex flex-col justify-between gap-5 transition-colors hover:border-fc-accent/50 group ${
                  isCompleted ? 'border-fc-success/40 glow-success' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.4 }}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10"
                      style={{ backgroundColor: `${mission.color}20`, color: mission.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>

                    <span
                      className={`text-xs font-heading font-semibold px-2.5 py-1 rounded-full ${
                        isCompleted
                          ? 'bg-fc-success/15 text-fc-success'
                          : isInProgress
                            ? 'bg-fc-accent/15 text-fc-accent'
                            : 'bg-white/5 text-fc-text-secondary'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Not Started'}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-heading font-bold text-xl text-fc-text uppercase tracking-wide group-hover:text-fc-accent transition-colors">
                      {mission.title}
                    </h2>
                    <p className="text-fc-text-secondary text-sm mt-1.5 leading-relaxed">
                      {mission.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/5">
                  <div className="text-xs text-fc-text-secondary flex items-center justify-between">
                    <span>Concepts</span>
                    <span className="text-fc-text font-medium">
                      {progress.discoveredConcepts.length} / {mission.conceptIds.length}
                    </span>
                  </div>

                  {isCompleted ? (
                    <div className="flex gap-2">
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate(`/mission/${id}/summary`)}
                        className="flex-1 py-2.5 px-3 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-1.5 btn-secondary"
                      >
                        <CheckCircle2 className="w-4 h-4 text-fc-success" />
                        <span>Summary</span>
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          dispatch({ type: 'REPLAY_MISSION', missionId: id });
                          navigate(`/mission/${id}`);
                        }}
                        className="py-2.5 px-3 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-1.5 btn-ghost border border-white/10"
                        title="Replay mission from start"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Replay</span>
                      </motion.button>
                    </div>
                  ) : (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => navigate(`/mission/${id}`)}
                      className="w-full py-2.5 px-4 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-all btn-primary"
                    >
                      <Play className="w-4 h-4" />
                      <span>{isInProgress ? 'Continue Mission' : 'Start Mission'}</span>
                    </motion.button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
