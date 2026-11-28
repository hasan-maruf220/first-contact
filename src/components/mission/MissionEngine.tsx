import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MissionDefinition, Choice, FeedbackContent } from '../../types';
import { useGame } from '../../context/GameContext';
import ZoriCharacter from '../character/ZoriCharacter';
import DialogueBubble from '../dialogue/DialogueBubble';
import ChoicePanel from './ChoicePanel';
import FeedbackCard from './FeedbackCard';
import ProgressBar from '../common/ProgressBar';
import MarketplaceSimulation from '../simulations/MarketplaceSimulation';
import CommunicationDecoder from '../simulations/CommunicationDecoder';
import TrafficCrossing from '../simulations/TrafficCrossing';

interface MissionEngineProps {
  mission: MissionDefinition;
  onComplete: () => void;
}

/** Renders narrative text cleanly with **bold** highlight segments */
function FormattedNarrative({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-fc-text leading-relaxed text-sm sm:text-base">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={lineIdx} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lineIdx}>
            {parts.map((part, partIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={partIdx} className="font-heading font-semibold text-fc-accent-secondary">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={partIdx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export default function MissionEngine({ mission, onComplete }: MissionEngineProps) {
  const { state, dispatch } = useGame();
  const missionProgress = state.missions[mission.id];
  const stepIndex = Math.min(missionProgress.currentStepIndex, mission.steps.length - 1);
  const currentStep = mission.steps[stepIndex];

  const [activeFeedback, setActiveFeedback] = useState<FeedbackContent | null>(null);

  // Ensure mission is started (or reset if someone navigates directly to a completed mission)
  useEffect(() => {
    if (missionProgress.status === 'NOT_STARTED') {
      dispatch({ type: 'START_MISSION', missionId: mission.id });
    }
  }, [mission.id, missionProgress.status, dispatch]);

  // Reset local step UI state and scroll to top cleanly when step changes
  useEffect(() => {
    setActiveFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stepIndex]);

  const recordStepConcepts = () => {
    currentStep?.content.conceptIds?.forEach((conceptId) => {
      dispatch({ type: 'DISCOVER_CONCEPT', missionId: mission.id, conceptId });
    });
  };

  const handleAdvance = () => {
    recordStepConcepts();
    if (stepIndex >= mission.steps.length - 1) {
      mission.conceptIds.forEach((conceptId) => {
        dispatch({ type: 'DISCOVER_CONCEPT', missionId: mission.id, conceptId });
      });
      dispatch({ type: 'COMPLETE_MISSION', missionId: mission.id });
      onComplete();
    } else {
      dispatch({ type: 'ADVANCE_STEP', missionId: mission.id });
    }
  };

  const handleChoiceSelect = (choice: Choice) => {
    dispatch({ type: 'RECORD_ATTEMPT', missionId: mission.id });
    setActiveFeedback(choice.feedback);
  };

  const renderSimulation = (simId?: string) => {
    switch (simId) {
      case 'marketplace':
        return <MarketplaceSimulation onComplete={handleAdvance} />;
      case 'communication-decoder':
        return <CommunicationDecoder onComplete={handleAdvance} />;
      case 'traffic-crossing':
        return <TrafficCrossing onComplete={handleAdvance} />;
      default:
        return (
          <div className="glass-panel p-6 text-center">
            <p className="text-fc-text-secondary">Simulation not found.</p>
            <button onClick={handleAdvance} className="btn-primary mt-4">
              Continue
            </button>
          </div>
        );
    }
  };

  if (!currentStep) return null;

  const { type, content } = currentStep;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 space-y-4 sm:space-y-5">
      {/* Mission Progress Header */}
      <div className="glass-panel p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-heading font-semibold uppercase tracking-wider text-fc-accent">
            {mission.title} Mission • {currentStep.phase.replace('_', ' ')}
          </span>
          <p className="text-xs text-fc-text-secondary mt-0.5">{mission.learningObjective}</p>
        </div>
        <div className="w-full sm:w-48">
          <ProgressBar
            value={stepIndex + 1}
            max={mission.steps.length}
            label={`Step ${stepIndex + 1} of ${mission.steps.length}`}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Zori + Dialogue / Narrative */}
          {type !== 'simulation' && (
            <div className="flex flex-col items-center gap-5">
              <ZoriCharacter
                expression={activeFeedback ? activeFeedback.zoriExpression : content.zoriExpression || 'curious'}
                size="md"
              />

              {content.narrative && (
                <div className="glass-panel p-5 sm:p-6 w-full max-w-2xl border-fc-highlight/30">
                  <FormattedNarrative text={content.narrative} />
                </div>
              )}

              {content.dialogue && !activeFeedback && (
                <div className="w-full max-w-2xl">
                  <DialogueBubble text={content.dialogue} speaker="zori" />
                </div>
              )}
            </div>
          )}

          {/* Step-specific interaction */}
          {type === 'choice' && content.choices && (
            activeFeedback ? (
              <FeedbackCard
                feedback={activeFeedback}
                onContinue={handleAdvance}
                onRetry={() => setActiveFeedback(null)}
              />
            ) : (
              <ChoicePanel choices={content.choices} onSelect={handleChoiceSelect} />
            )
          )}

          {type === 'simulation' && (
            <div className="space-y-4">
              {content.dialogue && (
                <div className="max-w-2xl mx-auto">
                  <DialogueBubble text={content.dialogue} speaker="zori" typingSpeed={18} />
                </div>
              )}
              {renderSimulation(content.simulationId)}
            </div>
          )}

          {(type === 'dialogue' || type === 'scenario' || type === 'explanation' || type === 'summary') && (
            <div className="flex justify-center pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAdvance}
                className="btn-primary"
              >
                {type === 'summary' ? 'View Discovery Summary' : 'Continue'}
              </motion.button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
