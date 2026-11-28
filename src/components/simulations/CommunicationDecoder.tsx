import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import ZoriCharacter from '../character/ZoriCharacter';

interface ConversationItem {
  id: string;
  lines: { speaker: string; text: string }[];
  zoriQuestion: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
    zoriReaction: string;
  }[];
}

const CONVERSATIONS: ConversationItem[] = [
  {
    id: 'greeting',
    lines: [
      { speaker: 'Human A', text: 'Good morning!' },
      { speaker: 'Human B', text: 'Good morning! How are you?' },
    ],
    zoriQuestion: 'Are they exchanging scientific information about the morning weather?',
    options: [
      {
        id: 'g-correct',
        text: 'No — it is a greeting used to start a friendly interaction.',
        isCorrect: true,
        feedback:
          'Correct! Greetings like "Good morning!" are polite social rituals that signal friendliness and open a conversation, not literal weather reports.',
        zoriReaction: 'Aha! So they are signaling friendliness before talking. That makes human interaction much warmer!',
      },
      {
        id: 'g-wrong1',
        text: 'Yes, they are confirming that the sun has risen.',
        isCorrect: false,
        feedback:
          'Not quite! Even though the words mention "morning," humans already know what time of day it is. They say this to greet each other kindly.',
        zoriReaction: 'Hmm, that seemed too obvious to report. Let us look at the other possibilities.',
      },
      {
        id: 'g-wrong2',
        text: 'They are asking for a detailed medical report.',
        isCorrect: false,
        feedback:
          'Actually, "How are you?" in a greeting is usually a polite way to show care, rather than a request for a full medical checkup.',
        zoriReaction: 'Oh! Good thing I asked before writing down their medical history!',
      },
    ],
  },
  {
    id: 'idiom',
    lines: [
      { speaker: 'Human A', text: 'This box is very heavy. Could you give me a hand?' },
      { speaker: 'Human B', text: 'Sure, I will help you carry it!' },
    ],
    zoriQuestion: 'Why does Human A want another person’s hand? Do humans detach their limbs?',
    options: [
      {
        id: 'i-wrong1',
        text: 'Yes, they are asking for a literal new hand.',
        isCorrect: false,
        feedback:
          'No! Humans cannot detach their hands. Here, "give me a hand" is a figure of speech (idiom) whose meaning depends on context.',
        zoriReaction: 'Phew! I was very worried for Human B for a moment!',
      },
      {
        id: 'i-correct',
        text: 'They need physical assistance — "give me a hand" means "help me."',
        isCorrect: true,
        feedback:
          'Exactly right! Words can have different meanings depending on context. Because Human A is carrying a heavy box, "give me a hand" means "help me."',
        zoriReaction: 'Context changes everything! So I should look at the whole situation, not just one word.',
      },
      {
        id: 'i-wrong2',
        text: 'They are asking Human B to wave goodbye.',
        isCorrect: false,
        feedback:
          'Look at the first sentence: "This box is very heavy." That context tells us Human A needs help lifting it.',
        zoriReaction: 'Let me re-read what Human A said about the heavy box...',
      },
    ],
  },
  {
    id: 'gratitude',
    lines: [
      { speaker: 'Human B', text: 'There you go, all set!' },
      { speaker: 'Human A', text: 'Thank you for helping me.' },
    ],
    zoriQuestion: 'Why does this human say "thank you" after the box is already moved?',
    options: [
      {
        id: 't-wrong1',
        text: 'It is a password required to unlock the door.',
        isCorrect: false,
        feedback:
          'Not a password! "Thank you" is a social expression of gratitude, not a technical code.',
        zoriReaction: 'Interesting theory, though I did not see any door unlock...',
      },
      {
        id: 't-correct',
        text: 'It expresses gratitude and politeness, which strengthens social relationships.',
        isCorrect: true,
        feedback:
          'Spot on! Saying "thank you" lets the helper know their effort is appreciated. Gratitude and politeness help humans cooperate and trust each other.',
        zoriReaction: 'Thank you for explaining that to me! See? I am already practicing gratitude!',
      },
      {
        id: 't-wrong2',
        text: 'It means they never want to speak to Human B again.',
        isCorrect: false,
        feedback:
          'Actually the opposite! Expressing gratitude makes people feel valued and encourages friendly interactions in the future.',
        zoriReaction: 'Oh, it brings people closer together! Let me try choosing the right meaning.',
      },
    ],
  },
];

interface CommunicationDecoderProps {
  onComplete: () => void;
}

export default function CommunicationDecoder({ onComplete }: CommunicationDecoderProps) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const current = CONVERSATIONS[index];
  const selectedOption = current.options.find((o) => o.id === selectedId);
  const isLast = index === CONVERSATIONS.length - 1;

  const handleSelect = (optionId: string) => {
    if (selectedOption?.isCorrect) return;
    setSelectedId(optionId);
  };

  const handleRetry = () => {
    setSelectedId(null);
  };

  const handleNext = () => {
    if (!selectedOption?.isCorrect) return;
    if (isLast) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
      setSelectedId(null);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Header with animated audio signal bars & progress dots */}
      <div className="flex items-center justify-between glass-panel px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
            {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.35, h, 0.35] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.14 }}
                className="w-1 h-4 rounded-full bg-fc-accent-secondary origin-bottom"
              />
            ))}
          </div>
          <span className="text-xs font-heading font-semibold uppercase tracking-wider text-fc-accent">
            Communication Decoder
          </span>
        </div>

        <div className="flex items-center gap-2" aria-label={`Conversation ${index + 1} of ${CONVERSATIONS.length}`}>
          {CONVERSATIONS.map((c, i) => (
            <motion.span
              key={c.id}
              animate={i === index ? { scale: [1, 1.3, 1] } : undefined}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i < index || (i === index && selectedOption?.isCorrect)
                  ? 'bg-fc-success'
                  : i === index
                    ? 'bg-fc-accent'
                    : 'bg-white/15'
              }`}
            />
          ))}
          <span className="text-xs text-fc-text-secondary ml-1">
            {index + 1} / {CONVERSATIONS.length}
          </span>
        </div>
      </div>

      {/* Conversation Bubbles */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-5"
        >
          <div className="glass-panel p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs text-fc-text-secondary mb-2">
              <MessageSquare className="w-4 h-4 text-fc-accent-secondary" />
              <span>Observed Human Conversation</span>
            </div>
            {current.lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: i * 0.2, type: 'spring', stiffness: 200, damping: 20 }}
                className={`p-3.5 rounded-2xl max-w-[85%] ${
                  i % 2 === 0
                    ? 'bg-fc-accent/15 border border-fc-accent/30 mr-auto'
                    : 'bg-fc-accent-secondary/15 border border-fc-accent-secondary/30 ml-auto text-right'
                }`}
              >
                <span className="text-[11px] font-heading font-semibold uppercase tracking-wider text-fc-text-secondary block mb-0.5">
                  {line.speaker}
                </span>
                <p className="text-fc-text text-sm sm:text-base">&ldquo;{line.text}&rdquo;</p>
              </motion.div>
            ))}
          </div>

          {/* Zori's Question */}
          <div className="flex items-start gap-3">
            <ZoriCharacter
              expression={
                selectedOption
                  ? selectedOption.isCorrect
                    ? 'happy'
                    : 'confused'
                  : 'curious'
              }
              size="sm"
            />
            <div className="glass-panel p-4 flex-1 border-fc-accent/30">
              <span className="text-xs font-heading font-semibold text-fc-accent uppercase tracking-wider block mb-1">
                Zori asks
              </span>
              <p className="text-fc-text text-sm sm:text-base">{current.zoriQuestion}</p>
            </div>
          </div>

          {/* Choices */}
          <div className="space-y-2.5">
            {current.options.map((opt, idx) => {
              const isSelected = selectedId === opt.id;
              let style = 'border-white/10 hover:border-fc-accent/50 hover:bg-fc-accent/5';
              if (isSelected) {
                style = opt.isCorrect
                  ? 'border-fc-success/60 bg-fc-success/10'
                  : 'border-red-400/60 bg-red-400/10';
              }

              return (
                <motion.button
                  key={opt.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  whileHover={!selectedOption?.isCorrect ? { x: 4 } : undefined}
                  whileTap={!selectedOption?.isCorrect ? { scale: 0.99 } : undefined}
                  onClick={() => handleSelect(opt.id)}
                  disabled={Boolean(selectedOption?.isCorrect)}
                  className={`w-full glass-panel p-4 text-left transition-colors border ${style} focus:outline-none focus:ring-2 focus:ring-fc-accent/50`}
                >
                  <span className="text-sm sm:text-base text-fc-text">{opt.text}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Feedback */}
      <AnimatePresence>
        {selectedOption && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            className={`p-5 rounded-2xl border ${
              selectedOption.isCorrect
                ? 'border-fc-success/40 bg-fc-success/5 glow-success'
                : 'border-red-400/40 bg-red-400/5'
            }`}
          >
            <div className="flex items-start gap-3">
              {selectedOption.isCorrect ? (
                <CheckCircle className="w-5 h-5 text-fc-success flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              )}
              <div className="space-y-2 text-sm">
                <p className="text-fc-text leading-relaxed">{selectedOption.feedback}</p>
                <p className="text-fc-accent italic">Zori: &ldquo;{selectedOption.zoriReaction}&rdquo;</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              {!selectedOption.isCorrect ? (
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleRetry}
                  className="btn-secondary text-sm flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleNext}
                  className="btn-primary text-sm"
                >
                  {isLast ? 'Complete Decoding' : 'Next Conversation'}
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
