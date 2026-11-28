import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DialogueBubbleProps {
  text: string;
  speaker: 'zori' | 'narrator' | 'system';
  onComplete?: () => void;
  typingSpeed?: number;
  className?: string;
}

export default function DialogueBubble({
  text,
  speaker,
  onComplete,
  typingSpeed = 25,
  className = '',
}: DialogueBubbleProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    let index = 0;
    const interval = setInterval(() => {
      index++;
      setDisplayedText(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, typingSpeed);
    return () => clearInterval(interval);
  }, [text, typingSpeed]);

  const skipTyping = () => {
    setDisplayedText(text);
    setIsComplete(true);
    onComplete?.();
  };

  const speakerStyles = {
    zori: 'border-fc-accent/30 bg-fc-accent/5',
    narrator: 'border-fc-highlight/30 bg-fc-highlight/5 italic',
    system: 'border-fc-accent-secondary/30 bg-fc-accent-secondary/5',
  };

  const speakerLabel = {
    zori: 'Zori',
    narrator: '',
    system: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl border p-5 ${speakerStyles[speaker]} ${className}`}
      onClick={!isComplete ? skipTyping : undefined}
      role={!isComplete ? 'button' : undefined}
      tabIndex={!isComplete ? 0 : undefined}
      onKeyDown={(e) => { if (!isComplete && (e.key === 'Enter' || e.key === ' ')) skipTyping(); }}
      aria-label={!isComplete ? 'Click to skip typing animation' : undefined}
    >
      {speakerLabel[speaker] && (
        <span className="text-xs font-heading font-semibold text-fc-accent uppercase tracking-wider mb-1 block">
          {speakerLabel[speaker]}
        </span>
      )}
      <p className="text-fc-text leading-relaxed whitespace-pre-line">
        {displayedText}
        {!isComplete && (
          <span className="inline-block w-0.5 h-4 bg-fc-accent ml-0.5 animate-pulse align-middle" />
        )}
      </p>
    </motion.div>
  );
}
