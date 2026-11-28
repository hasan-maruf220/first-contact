import { motion } from 'framer-motion';
import { FeedbackContent } from '../../types';
import ZoriCharacter from '../character/ZoriCharacter';
import { CheckCircle, XCircle, AlertCircle, Lightbulb } from 'lucide-react';

interface FeedbackCardProps {
  feedback: FeedbackContent;
  onContinue: () => void;
  onRetry?: () => void;
}

export default function FeedbackCard({ feedback, onContinue, onRetry }: FeedbackCardProps) {
  const isCorrect = feedback.type === 'correct';
  const isPartial = feedback.type === 'partial';

  const borderColor = isCorrect
    ? 'border-fc-success/40'
    : isPartial
      ? 'border-fc-warning/40'
      : 'border-red-400/40';

  const bgColor = isCorrect
    ? 'bg-fc-success/5'
    : isPartial
      ? 'bg-fc-warning/5'
      : 'bg-red-400/5';

  const Icon = isCorrect ? CheckCircle : isPartial ? AlertCircle : XCircle;
  const iconColor = isCorrect ? 'text-fc-success' : isPartial ? 'text-fc-warning' : 'text-red-400';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl border p-6 ${borderColor} ${bgColor} max-w-xl mx-auto`}
    >
      <div className="flex items-start gap-3 mb-4">
        <Icon className={`w-6 h-6 mt-0.5 flex-shrink-0 ${iconColor}`} />
        <div>
          <h3 className={`font-heading font-semibold text-lg ${iconColor}`}>{feedback.title}</h3>
          <p className="text-fc-text leading-relaxed mt-2">{feedback.explanation}</p>
        </div>
      </div>

      {/* Zori's reaction */}
      <div className="flex items-start gap-3 mt-4 pt-4 border-t border-white/5">
        <ZoriCharacter expression={feedback.zoriExpression} size="sm" animate={false} />
        <div className="glass-panel p-3 flex-1">
          <span className="text-xs font-heading font-semibold text-fc-accent uppercase tracking-wider block mb-1">Zori</span>
          <p className="text-fc-text text-sm leading-relaxed">{feedback.zoriReaction}</p>
        </div>
      </div>

      {/* Hint for incorrect */}
      {feedback.hint && !isCorrect && (
        <div className="flex items-start gap-2 mt-4 p-3 rounded-lg bg-fc-warning/5 border border-fc-warning/20">
          <Lightbulb className="w-4 h-4 text-fc-warning mt-0.5 flex-shrink-0" />
          <p className="text-sm text-fc-warning">{feedback.hint}</p>
        </div>
      )}

      <div className="flex justify-center gap-3 mt-5">
        {!isCorrect && onRetry && (
          <button onClick={onRetry} className="btn-secondary">
            Try Again
          </button>
        )}
        <button onClick={onContinue} className="btn-primary">
          {isCorrect || isPartial ? 'Continue' : 'Continue Anyway'}
        </button>
      </div>
    </motion.div>
  );
}
