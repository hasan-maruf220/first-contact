import { motion } from 'framer-motion';
import { Choice, FeedbackContent } from '../../types';

interface ChoicePanelProps {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
  disabled?: boolean;
}

export default function ChoicePanel({ choices, onSelect, disabled }: ChoicePanelProps) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xl mx-auto">
      <p className="text-sm text-fc-text-secondary font-medium text-center mb-1">
        Choose your answer:
      </p>
      {choices.map((choice, i) => (
        <motion.button
          key={choice.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          onClick={() => onSelect(choice)}
          disabled={disabled}
          className="glass-panel p-4 text-left hover:border-fc-accent/50 hover:bg-fc-accent/5
                     transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                     focus:outline-none focus:ring-2 focus:ring-fc-accent/50"
        >
          <span className="text-fc-text leading-relaxed">{choice.text}</span>
        </motion.button>
      ))}
    </div>
  );
}
