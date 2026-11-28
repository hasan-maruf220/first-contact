import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, RotateCcw, Compass } from 'lucide-react';
import { MissionId } from '../types';
import { missions } from '../data/missions';
import { getConceptsByModule } from '../data/concepts/all-concepts';
import { useGame } from '../context/GameContext';
import NavHeader from '../components/common/NavHeader';
import StarfieldBackground from '../components/common/StarfieldBackground';
import ZoriCharacter from '../components/character/ZoriCharacter';
import ConceptCard from '../components/progress/ConceptCard';

export default function SummaryScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { dispatch } = useGame();

  const missionId = (id as MissionId) || 'economy';
  const mission = missions[missionId];
  const concepts = getConceptsByModule(missionId);

  if (!mission) {
    return null;
  }

  const handleReplay = () => {
    dispatch({ type: 'REPLAY_MISSION', missionId });
    navigate(`/mission/${missionId}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <StarfieldBackground />
      <NavHeader backTo="/explorer" backLabel="Explorer" title={`${mission.title} Summary`} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8 sm:py-12 space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="glass-panel p-6 sm:p-8 text-center space-y-4 border-fc-success/40 glow-success relative overflow-hidden"
        >
          <div className="flex justify-center">
            <ZoriCharacter expression="celebrating" size="lg" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fc-success/15 text-fc-success text-xs font-heading font-semibold uppercase tracking-wider"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mission Completed
          </motion.div>

          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-fc-text">
            What Zori Discovered in {mission.title}
          </h1>
          <p className="text-fc-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            {mission.learningObjective}
          </p>
        </motion.div>

        <section className="space-y-4">
          <h2 className="font-heading font-semibold text-lg text-fc-text">
            Key Concepts Acquired ({concepts.length})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {concepts.map((concept, idx) => (
              <motion.div
                key={concept.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + idx * 0.08 }}
              >
                <ConceptCard concept={concept} />
              </motion.div>
            ))}
          </div>
        </section>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleReplay}
            className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay Mission</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/explorer')}
            className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Compass className="w-4 h-4" />
            <span>Return to Civilization Explorer</span>
          </motion.button>
        </div>
      </main>
    </div>
  );
}
