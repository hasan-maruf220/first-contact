import { useNavigate } from 'react-router-dom';
import { SkipForward, ShieldCheck } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { introDialogue } from '../data/dialogue/introduction';
import StarfieldBackground from '../components/common/StarfieldBackground';
import DialogueSequence from '../components/dialogue/DialogueSequence';

export default function IntroductionScreen() {
  const navigate = useNavigate();
  const { dispatch } = useGame();

  const handleFinish = () => {
    dispatch({ type: 'COMPLETE_INTRO' });
    navigate('/explorer');
  };

  return (
    <main className="min-h-screen relative flex flex-col justify-between px-4 py-8">
      <StarfieldBackground />

      {/* Top Bar */}
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-heading text-fc-accent-secondary border-fc-accent-secondary/30">
          <ShieldCheck className="w-4 h-4" />
          <span>Role: Human Civilization Guide</span>
        </div>

        <button
          onClick={handleFinish}
          className="btn-ghost text-sm flex items-center gap-1.5"
        >
          <span>Skip Introduction</span>
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Main Dialogue Sequence */}
      <div className="my-auto py-8">
        <DialogueSequence entries={introDialogue} onComplete={handleFinish} />
      </div>

      <div className="text-center text-xs text-fc-text-secondary">
        Click a dialogue box to complete text early
      </div>
    </main>
  );
}
