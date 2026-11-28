import React from 'react';
import { motion } from 'framer-motion';

export type ZoriExpressionType = 'curious' | 'confused' | 'happy' | 'surprised' | 'thinking' | 'celebrating';

interface ZoriCharacterProps {
  expression?: ZoriExpressionType;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  animate?: boolean;
}

const sizeMap = {
  sm: 64,
  md: 96,
  lg: 140,
  xl: 190,
};

const expressionEyes: Record<ZoriExpressionType, { left: React.ReactNode; right: React.ReactNode }> = {
  curious: {
    left: <ellipse cx="35" cy="42" rx="8" ry="10" fill="#36D9D0" />,
    right: <ellipse cx="65" cy="42" rx="8" ry="10" fill="#36D9D0" />,
  },
  confused: {
    left: <ellipse cx="35" cy="44" rx="7" ry="6" fill="#36D9D0" />,
    right: <ellipse cx="65" cy="40" rx="8" ry="10" fill="#36D9D0" />,
  },
  happy: {
    left: (
      <>
        <ellipse cx="35" cy="42" rx="8" ry="10" fill="#36D9D0" />
        <ellipse cx="35" cy="38" rx="9" ry="6" fill="#111A30" />
      </>
    ),
    right: (
      <>
        <ellipse cx="65" cy="42" rx="8" ry="10" fill="#36D9D0" />
        <ellipse cx="65" cy="38" rx="9" ry="6" fill="#111A30" />
      </>
    ),
  },
  surprised: {
    left: <ellipse cx="35" cy="42" rx="10" ry="12" fill="#36D9D0" />,
    right: <ellipse cx="65" cy="42" rx="10" ry="12" fill="#36D9D0" />,
  },
  thinking: {
    left: <ellipse cx="37" cy="41" rx="7" ry="9" fill="#36D9D0" />,
    right: <ellipse cx="67" cy="41" rx="7" ry="9" fill="#36D9D0" />,
  },
  celebrating: {
    left: (
      <>
        <ellipse cx="35" cy="42" rx="8" ry="10" fill="#36D9D0" />
        <ellipse cx="35" cy="38" rx="9" ry="6" fill="#111A30" />
      </>
    ),
    right: (
      <>
        <ellipse cx="65" cy="42" rx="8" ry="10" fill="#36D9D0" />
        <ellipse cx="65" cy="38" rx="9" ry="6" fill="#111A30" />
      </>
    ),
  },
};

const expressionMouths: Record<ZoriExpressionType, React.ReactNode> = {
  curious: <ellipse cx="50" cy="65" rx="6" ry="4" fill="#6C8CFF" />,
  confused: <path d="M40 64 Q50 60 60 64" stroke="#6C8CFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />,
  happy: <path d="M36 62 Q50 74 64 62" stroke="#6C8CFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />,
  surprised: <ellipse cx="50" cy="66" rx="7" ry="6" fill="#6C8CFF" />,
  thinking: <path d="M42 65 Q50 62 58 65" stroke="#6C8CFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />,
  celebrating: <path d="M34 60 Q50 76 66 60" stroke="#6C8CFF" strokeWidth="3" fill="none" strokeLinecap="round" />,
};

function getBodyAnimation(expression: ZoriExpressionType, animate: boolean) {
  if (!animate) return {};
  switch (expression) {
    case 'celebrating':
      return {
        y: [0, -14, 0, -8, 0],
        rotate: [0, -5, 5, -3, 0],
        transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'confused':
      return {
        y: [0, -6, 0],
        rotate: [-4, 4, -4],
        transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'surprised':
      return {
        y: [0, -10, 0],
        scale: [1, 1.04, 1],
        transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'thinking':
      return {
        y: [0, -7, 0],
        rotate: [0, 3, 0],
        transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
      };
    default:
      return {
        y: [0, -10, 0],
        transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' as const },
      };
  }
}

export default function ZoriCharacter({
  expression = 'curious',
  size = 'md',
  className = '',
  animate = true,
}: ZoriCharacterProps) {
  const dim = sizeMap[size];
  const eyes = expressionEyes[expression];
  const mouth = expressionMouths[expression];
  const isCelebrating = expression === 'celebrating';

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: dim, height: dim + 16 }}
      animate={getBodyAnimation(expression, animate)}
      whileHover={animate ? { scale: 1.07 } : undefined}
      role="img"
      aria-label={`Zori the alien, looking ${expression}`}
    >
      {/* Floating expression indicator */}
      {animate && expression === 'confused' && (
        <motion.span
          animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="absolute -top-1 right-1 font-heading font-bold text-fc-warning text-lg select-none"
          aria-hidden="true"
        >
          ?
        </motion.span>
      )}
      {animate && expression === 'surprised' && (
        <motion.span
          animate={{ y: [0, -6, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="absolute -top-1 right-1 font-heading font-bold text-fc-accent-secondary text-lg select-none"
          aria-hidden="true"
        >
          !
        </motion.span>
      )}

      <svg viewBox="0 0 100 100" width={dim} height={dim} xmlns="http://www.w3.org/2000/svg">
        {/* Soft aura behind Zori */}
        <circle cx="50" cy="48" r="42" fill="#6C8CFF" opacity="0.06" />

        {/* Antenna with pulsing beacon */}
        <line x1="50" y1="8" x2="50" y2="18" stroke="#B78AFF" strokeWidth="2.5" strokeLinecap="round" />
        {animate && (
          <motion.circle
            cx="50"
            cy="6"
            r="6"
            stroke="#B78AFF"
            strokeWidth="1.2"
            fill="none"
            animate={{ scale: [0.6, 1.5], opacity: [0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <circle cx="50" cy="6" r="3.5" fill="#B78AFF" />

        {/* Head glow */}
        <ellipse cx="50" cy="48" rx="34" ry="32" fill="#6C8CFF" opacity="0.08" />

        {/* Head */}
        <ellipse cx="50" cy="48" rx="30" ry="28" fill="#111A30" stroke="#6C8CFF" strokeWidth="2" />

        {/* Blinking Eye Group */}
        <motion.g
          animate={
            animate
              ? {
                  scaleY: [1, 1, 0.1, 1, 1],
                }
              : undefined
          }
          transition={{
            duration: 4.5,
            repeat: Infinity,
            times: [0, 0.92, 0.95, 0.98, 1],
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '50px 42px' }}
        >
          {eyes.left}
          {eyes.right}
          <circle cx="33" cy="39" r="3" fill="white" opacity="0.35" />
          <circle cx="63" cy="39" r="3" fill="white" opacity="0.35" />
          <circle cx={expression === 'thinking' ? '39' : '37'} cy={expression === 'thinking' ? '40' : '43'} r="3" fill="#080D1C" />
          <circle cx={expression === 'thinking' ? '69' : '67'} cy={expression === 'thinking' ? '40' : '43'} r="3" fill="#080D1C" />
        </motion.g>

        {/* Mouth */}
        {mouth}

        {/* Cheek blush for happy/celebrating */}
        {(expression === 'happy' || expression === 'celebrating') && (
          <>
            <ellipse cx="24" cy="55" rx="6" ry="3" fill="#B78AFF" opacity="0.22" />
            <ellipse cx="76" cy="55" rx="6" ry="3" fill="#B78AFF" opacity="0.22" />
          </>
        )}

        {/* Celebration stars */}
        {isCelebrating && (
          <>
            <motion.circle
              cx="15"
              cy="20"
              r="2.2"
              fill="#FFCA75"
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <motion.circle
              cx="85"
              cy="25"
              r="2"
              fill="#36D9D0"
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.4 }}
            />
            <motion.circle
              cx="18"
              cy="75"
              r="1.8"
              fill="#B78AFF"
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.8 }}
            />
            <motion.circle
              cx="82"
              cy="72"
              r="2.2"
              fill="#FFCA75"
              animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 1.1 }}
            />
          </>
        )}

        {/* Body & Little Hovering Arms */}
        <ellipse cx="50" cy="88" rx="16" ry="10" fill="#111A30" stroke="#6C8CFF" strokeWidth="1.5" />
        <motion.ellipse
          cx="30"
          cy="86"
          rx="4"
          ry="2.5"
          fill="#111A30"
          stroke="#6C8CFF"
          strokeWidth="1.2"
          animate={animate && isCelebrating ? { rotate: [-20, 25, -20] } : undefined}
          transition={{ duration: 0.7, repeat: Infinity }}
          style={{ transformOrigin: '34px 86px' }}
        />
        <motion.ellipse
          cx="70"
          cy="86"
          rx="4"
          ry="2.5"
          fill="#111A30"
          stroke="#6C8CFF"
          strokeWidth="1.2"
          animate={animate && isCelebrating ? { rotate: [20, -25, 20] } : undefined}
          transition={{ duration: 0.7, repeat: Infinity }}
          style={{ transformOrigin: '66px 86px' }}
        />
      </svg>
    </motion.div>
  );
}
