import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface StarfieldBackgroundProps {
  showEarth?: boolean;
}

export default function StarfieldBackground({ showEarth = false }: StarfieldBackgroundProps) {
  const stars = useMemo(
    () =>
      Array.from({ length: 75 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: (i % 3) + 1,
        delay: (i % 10) * 0.4,
        duration: 2.4 + (i % 4) * 0.8,
        opacity: 0.25 + ((i * 11) % 6) * 0.12,
      })),
    []
  );

  const shootingStars = useMemo(
    () => [
      { id: 1, top: '14%', left: '15%', delay: 1.5, duration: 7 },
      { id: 2, top: '28%', left: '62%', delay: 5.2, duration: 9 },
      { id: 3, top: '8%', left: '42%', delay: 8.8, duration: 11 },
    ],
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10" aria-hidden="true">
      {/* Deep space base */}
      <div className="absolute inset-0 bg-fc-bg" />

      {/* Breathing nebula glows */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, #6C8CFF, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 -right-20 w-[520px] h-[520px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, #B78AFF, transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0], opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/3 right-1/4 w-[380px] h-[380px] rounded-full blur-[110px]"
        style={{ background: 'radial-gradient(circle, #36D9D0, transparent 70%)' }}
      />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          animate={{ opacity: [star.opacity * 0.4, star.opacity, star.opacity * 0.4], scale: [1, 1.35, 1] }}
          transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: 'easeInOut' }}
          className="absolute rounded-full bg-fc-text"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        />
      ))}

      {/* Subtle shooting stars */}
      {shootingStars.map((s) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 0.9, 0],
            x: [0, 220],
            y: [0, 110],
          }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            repeatDelay: s.duration,
            delay: s.delay,
            ease: 'easeOut',
          }}
          className="absolute w-20 h-[1.5px] rounded-full rotate-[26deg]"
          style={{
            top: s.top,
            left: s.left,
            background: 'linear-gradient(90deg, transparent, #36D9D0, #F4F6FF)',
          }}
        />
      ))}

      {/* Stylized Earth horizon with atmospheric pulse */}
      {showEarth && (
        <>
          <motion.div
            animate={{ opacity: [0.25, 0.4, 0.25], scale: [1, 1.02, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-56 left-1/2 -translate-x-1/2 w-[960px] h-[420px] rounded-[100%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 20%, rgba(54, 217, 208, 0.35), rgba(108, 140, 255, 0.2) 45%, transparent 75%)',
              boxShadow: '0 -12px 70px rgba(108, 140, 255, 0.3)',
            }}
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-[390px] left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full border border-dashed border-fc-accent/15"
          />
        </>
      )}
    </div>
  );
}
