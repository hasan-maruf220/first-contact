import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoriExpression } from '../../types';
import DialogueBubble from './DialogueBubble';
import ZoriCharacter from '../character/ZoriCharacter';

interface DialogueEntry {
  speaker: 'zori' | 'narrator' | 'system';
  text: string;
  zoriExpression?: ZoriExpression;
}

interface DialogueSequenceProps {
  entries: DialogueEntry[];
  onComplete: () => void;
  showZori?: boolean;
}

export default function DialogueSequence({ entries, onComplete, showZori = true }: DialogueSequenceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  const current = entries[currentIndex];
  const isLast = currentIndex >= entries.length - 1;

  const handleContinue = useCallback(() => {
    if (!typingDone) return;
    if (isLast) {
      onComplete();
    } else {
      setCurrentIndex((i) => i + 1);
      setTypingDone(false);
    }
  }, [typingDone, isLast, onComplete]);

  if (!current) return null;

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
      {showZori && (
        <ZoriCharacter
          expression={current.zoriExpression || 'curious'}
          size="lg"
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="w-full"
        >
          <DialogueBubble
            text={current.text}
            speaker={current.speaker}
            onComplete={() => setTypingDone(true)}
          />
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <span className="text-fc-text-secondary text-sm">
          {currentIndex + 1} / {entries.length}
        </span>
        {typingDone && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-primary"
            onClick={handleContinue}
          >
            {isLast ? 'Continue' : 'Next'}
          </motion.button>
        )}
      </div>
    </div>
  );
}
