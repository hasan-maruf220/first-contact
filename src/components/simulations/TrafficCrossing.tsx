import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Footprints, Hand, AlertTriangle, CheckCircle2, RotateCcw, Car } from 'lucide-react';
import ZoriCharacter from '../character/ZoriCharacter';

type LightState = 'red' | 'yellow' | 'green';

const LIGHT_DURATIONS: Record<LightState, number> = {
  red: 4500,
  green: 9000,
  yellow: 3000,
};

interface TrafficCrossingProps {
  onComplete: () => void;
}

export default function TrafficCrossing({ onComplete }: TrafficCrossingProps) {
  const [light, setLight] = useState<LightState>('red');
  const [hasCheckedRoad, setHasCheckedRoad] = useState(false);
  const [needsCheckHint, setNeedsCheckHint] = useState(false);
  const [crossingStatus, setCrossingStatus] = useState<'waiting' | 'crossed' | 'danger' | 'caution'>('waiting');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning' | 'danger';
    message: string;
  } | null>(null);

  // Automatic deterministic traffic light cycle while waiting.
  // Pauses on green once the user has checked the road so it won't unexpectedly flip right as they click Cross.
  useEffect(() => {
    if (crossingStatus === 'crossed') return;
    if (light === 'green' && hasCheckedRoad) return;

    const timer = setTimeout(() => {
      setLight((prev) => {
        if (prev === 'red') return 'green';
        if (prev === 'green') return 'yellow';
        return 'red';
      });
      setHasCheckedRoad(false);
      setNeedsCheckHint(false);
      setCrossingStatus('waiting');
      setFeedback(null);
    }, LIGHT_DURATIONS[light]);

    return () => clearTimeout(timer);
  }, [light, crossingStatus, hasCheckedRoad]);

  const handleCheckRoad = () => {
    setHasCheckedRoad(true);
    setNeedsCheckHint(false);
    if (light === 'green') {
      setCrossingStatus('waiting');
      setFeedback({
        type: 'success',
        message: 'You looked both ways and the road is clear! Now click "Cross Road Now" to guide Zori across safely.',
      });
    } else if (light === 'yellow') {
      setFeedback({
        type: 'warning',
        message: 'The light is yellow — vehicles are preparing to move or clear the intersection. Wait for green.',
      });
    } else {
      setFeedback({
        type: 'warning',
        message: 'You checked the road, and vehicles are moving because the pedestrian signal is RED. Wait for green!',
      });
    }
  };

  const handleWait = () => {
    setCrossingStatus('waiting');
    setNeedsCheckHint(false);
    setFeedback({
      type: 'success',
      message:
        light === 'red'
          ? 'Smart choice! On red, humans always wait safely on the sidewalk.'
          : light === 'yellow'
            ? 'Good caution! Yellow means prepare to stop and wait until the next green cycle.'
            : 'Waiting is safe! When you are ready on green, click "Look Both Ways" and then "Cross Road Now".',
    });
  };

  const handleCross = () => {
    if (light === 'red') {
      setCrossingStatus('danger');
      setFeedback({
        type: 'danger',
        message:
          'Danger! Red means STOP. Cars are moving through the intersection, so Zori had to jump back onto the sidewalk. Never cross on red.',
      });
      return;
    }

    if (light === 'yellow') {
      setCrossingStatus('caution');
      setFeedback({
        type: 'warning',
        message:
          'Risky! Yellow means the signal is about to turn red. Wait on the sidewalk for the next green light.',
      });
      return;
    }

    if (!hasCheckedRoad) {
      setCrossingStatus('caution');
      setNeedsCheckHint(true);
      setFeedback({
        type: 'warning',
        message:
          'Wait, Zori! A green light permits movement, but it does NOT guarantee safety on its own. Click "Look Both Ways" first to verify the road is clear!',
      });
      return;
    }

    setCrossingStatus('crossed');
    setFeedback({
      type: 'success',
      message:
        'Safe crossing! You waited for green, looked both ways to verify the road was clear, and guided Zori safely across.',
    });
  };

  const handleReset = () => {
    setLight('red');
    setHasCheckedRoad(false);
    setNeedsCheckHint(false);
    setCrossingStatus('waiting');
    setFeedback(null);
  };

  const carsMoving = light === 'red';
  const signalColorClass =
    light === 'red'
      ? 'text-red-400 bg-red-500/15 border-red-400/30'
      : light === 'yellow'
        ? 'text-fc-warning bg-fc-warning/15 border-fc-warning/30'
        : 'text-fc-success bg-fc-success/15 border-fc-success/30';

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Traffic Light & Road Scene */}
      <div className="glass-panel p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <h3 className="font-heading font-bold text-lg text-fc-text">Crossing the Human City</h3>
            <span className={`text-[11px] font-heading font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${signalColorClass}`}>
              {light === 'red' ? 'Stop' : light === 'yellow' ? 'Caution' : hasCheckedRoad ? 'Clear • Walk' : 'Green • Check First'}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={handleReset}
            className="btn-ghost text-xs flex items-center gap-1.5"
            aria-label="Reset traffic simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </motion.button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Animated Traffic Signal */}
          <div
            className="bg-fc-bg border-2 border-white/15 rounded-2xl p-3 flex sm:flex-col gap-3 items-center shadow-lg"
            aria-label={`Traffic light is currently ${light}`}
          >
            <motion.div
              animate={light === 'red' ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-colors duration-300 ${
                light === 'red'
                  ? 'bg-red-500 shadow-[0_0_24px_rgba(239,68,68,0.9)]'
                  : 'bg-red-950/60'
              }`}
              title="Red: Stop"
            />
            <motion.div
              animate={light === 'yellow' ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-colors duration-300 ${
                light === 'yellow'
                  ? 'bg-fc-warning shadow-[0_0_24px_rgba(255,202,117,0.9)]'
                  : 'bg-yellow-950/60'
              }`}
              title="Yellow: Caution / Prepare to stop"
            />
            <motion.div
              animate={light === 'green' ? { scale: [1, 1.12, 1] } : { scale: 1 }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-colors duration-300 ${
                light === 'green'
                  ? 'bg-fc-success shadow-[0_0_24px_rgba(85,214,162,0.9)]'
                  : 'bg-emerald-950/60'
              }`}
              title="Green: Proceed when safe and clear"
            />
          </div>

          {/* Animated Road, Moving Vehicles & Crosswalk */}
          <div className="flex-1 w-full bg-fc-bg/80 border border-white/10 rounded-2xl p-3.5 sm:p-4 relative overflow-hidden space-y-2.5">
            <div className="flex items-center justify-between text-xs text-fc-text-secondary">
              <span>Sidewalk A</span>
              <span className="uppercase tracking-wider font-heading font-semibold text-fc-text">
                Signal: {light.toUpperCase()} {hasCheckedRoad ? '• Road Checked ✓' : ''}
              </span>
              <span>Sidewalk B</span>
            </div>

            {/* Signal phase timer bar */}
            {crossingStatus !== 'crossed' && !(light === 'green' && hasCheckedRoad) && (
              <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  key={light}
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: LIGHT_DURATIONS[light] / 1000, ease: 'linear' }}
                  className={`h-full rounded-full ${
                    light === 'red' ? 'bg-red-500' : light === 'yellow' ? 'bg-fc-warning' : 'bg-fc-success'
                  }`}
                />
              </div>
            )}

            <div className="relative h-28 sm:h-32 rounded-xl bg-slate-900/95 border border-white/10 flex items-center overflow-hidden">
              {/* Left & Right Sidewalk strips */}
              <div className="absolute left-0 inset-y-0 w-14 sm:w-16 bg-slate-800/70 border-r border-white/10 pointer-events-none" />
              <div className="absolute right-0 inset-y-0 w-14 sm:w-16 bg-slate-800/70 border-l border-white/10 pointer-events-none" />

              {/* Road asphalt center lane divider */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] border-l-2 border-dashed border-fc-warning/30 pointer-events-none" />

              {/* Crosswalk zebra stripes */}
              <div className="absolute inset-x-16 sm:inset-x-20 inset-y-3 flex flex-col justify-between pointer-events-none opacity-30">
                {[0, 1, 2, 3].map((stripe) => (
                  <div key={stripe} className="h-2.5 w-full bg-white rounded-sm" />
                ))}
              </div>

              {/* Moving traffic vehicles when pedestrian light is RED */}
              <AnimatePresence>
                {carsMoving && (
                  <>
                    <motion.div
                      initial={{ y: -40, opacity: 0 }}
                      animate={{ y: [-40, 140], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-[38%] top-0 text-fc-accent pointer-events-none"
                      aria-hidden="true"
                    >
                      <div className="p-1.5 rounded-lg bg-fc-accent/20 border border-fc-accent/50 shadow-[0_0_12px_rgba(108,140,255,0.4)]">
                        <Car className="w-5 h-5" />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ y: 140, opacity: 0 }}
                      animate={{ y: [140, -40], opacity: [0, 1, 1, 0] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: 0.7 }}
                      className="absolute right-[38%] top-0 text-fc-highlight pointer-events-none"
                      aria-hidden="true"
                    >
                      <div className="p-1.5 rounded-lg bg-fc-highlight/20 border border-fc-highlight/50 shadow-[0_0_12px_rgba(183,138,255,0.4)]">
                        <Car className="w-5 h-5" />
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>

              {/* Zori crossing animation (responsive percentage position) */}
              <motion.div
                animate={{
                  left:
                    crossingStatus === 'crossed'
                      ? 'calc(100% - 70px)'
                      : crossingStatus === 'danger'
                        ? '42px'
                        : '6px',
                }}
                transition={{
                  duration: crossingStatus === 'crossed' ? 1.0 : 0.4,
                  ease: 'easeInOut',
                }}
                className="absolute top-1/2 -translate-y-1/2 z-10"
              >
                <ZoriCharacter
                  expression={
                    crossingStatus === 'crossed'
                      ? 'celebrating'
                      : crossingStatus === 'danger'
                        ? 'surprised'
                        : 'curious'
                  }
                  size="sm"
                  animate={crossingStatus === 'crossed'}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        {crossingStatus !== 'crossed' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              animate={needsCheckHint ? { scale: [1, 1.04, 1] } : undefined}
              transition={needsCheckHint ? { duration: 1, repeat: Infinity } : undefined}
              onClick={handleCheckRoad}
              className={`py-2.5 px-4 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 border transition-all ${
                hasCheckedRoad
                  ? 'bg-fc-success/15 border-fc-success/50 text-fc-success'
                  : needsCheckHint
                    ? 'bg-fc-warning/15 border-fc-warning text-fc-warning shadow-[0_0_16px_rgba(255,202,117,0.3)]'
                    : 'bg-white/5 border-white/15 text-fc-text hover:border-fc-accent/50'
              }`}
            >
              <Eye className="w-4 h-4" />
              {hasCheckedRoad ? 'Road Checked ✓' : 'Look Both Ways'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleWait}
              className="py-2.5 px-4 rounded-xl font-heading font-semibold text-sm flex items-center justify-center gap-2 bg-white/5 border border-white/15 text-fc-text hover:border-fc-accent/50 transition-all"
            >
              <Hand className="w-4 h-4" />
              Wait Safely
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCross}
              className="btn-primary py-2.5 px-4 text-sm flex items-center justify-center gap-2"
            >
              <Footprints className="w-4 h-4" />
              Cross Road Now
            </motion.button>
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={feedback.message}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`p-4 rounded-2xl border flex items-start gap-3 ${
              feedback.type === 'success'
                ? 'border-fc-success/40 bg-fc-success/10 glow-success'
                : feedback.type === 'warning'
                  ? 'border-fc-warning/40 bg-fc-warning/10'
                  : 'border-red-400/40 bg-red-400/10'
            }`}
            role="status"
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-fc-success flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle
                className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                  feedback.type === 'warning' ? 'text-fc-warning' : 'text-red-400'
                }`}
              />
            )}
            <div className="flex-1 text-sm text-fc-text leading-relaxed">
              <p>{feedback.message}</p>
              {crossingStatus === 'crossed' && (
                <div className="mt-3">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onComplete}
                    className="btn-primary text-sm"
                  >
                    Continue Mission
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
