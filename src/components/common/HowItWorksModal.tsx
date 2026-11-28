import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Compass, MessageSquare, BookOpen } from 'lucide-react';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HowItWorksModal({ isOpen, onClose }: HowItWorksModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-it-works-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel glow-accent max-w-lg w-full p-6 sm:p-8 relative"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 rounded-lg text-fc-text-secondary hover:text-fc-text hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 id="how-it-works-title" className="font-heading font-bold text-2xl text-fc-text mb-2">
              How FIRST CONTACT Works
            </h2>
            <p className="text-fc-text-secondary text-sm mb-6">
              You are Zori&apos;s Human Civilization Guide. Zori knows nothing about Earth — no prior knowledge is assumed!
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <Compass className="w-5 h-5 text-fc-accent mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-fc-text text-sm">1. Explore Three Core Areas</h3>
                  <p className="text-xs text-fc-text-secondary mt-1">
                    Visit Economy, Communication, and Daily Life in any order you choose.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <MessageSquare className="w-5 h-5 text-fc-accent-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-fc-text text-sm">2. Guide Zori Through Scenarios</h3>
                  <p className="text-xs text-fc-text-secondary mt-1">
                    Answer Zori&apos;s curious questions and run hands-on simulations like budgeting at a marketplace, decoding idioms, and crossing a busy street.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <BookOpen className="w-5 h-5 text-fc-highlight mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-heading font-semibold text-fc-text text-sm">3. Build the Knowledge Archive</h3>
                  <p className="text-xs text-fc-text-secondary mt-1">
                    Learn from helpful feedback — never just &ldquo;wrong&rdquo; — and track every concept Zori discovers.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button onClick={onClose} className="btn-primary px-6 py-2.5 text-sm">
                Got It
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
