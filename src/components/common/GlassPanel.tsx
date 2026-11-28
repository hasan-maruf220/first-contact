import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}

export default function GlassPanel({ children, className = '', glow = false }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel ${glow ? 'glow-accent' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
