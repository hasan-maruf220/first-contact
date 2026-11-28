import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface ResetConfirmDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ResetConfirmDialog({ isOpen, onConfirm, onCancel }: ResetConfirmDialogProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onCancel]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel border-fc-warning/40 max-w-md w-full p-6"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-fc-warning/15 text-fc-warning flex-shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h2 id="reset-dialog-title" className="font-heading font-bold text-lg text-fc-text">
                  Reset All Progress?
                </h2>
                <p className="text-sm text-fc-text-secondary mt-1.5 leading-relaxed">
                  This will clear your completed missions, discovered concepts, and introduction progress from this browser. This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={onCancel} className="btn-ghost text-sm">
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 rounded-xl bg-red-500/80 hover:bg-red-500 text-white font-heading font-semibold text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                Yes, Reset Progress
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
