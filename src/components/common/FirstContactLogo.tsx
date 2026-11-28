import { motion } from 'framer-motion';

interface FirstContactLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * Custom FIRST CONTACT emblem:
 * A stylized planet with an orbiting signal arc and dual-contact beacon nodes,
 * representing humanity and an extraterrestrial visitor meeting.
 */
export default function FirstContactLogo({
  size = 36,
  animated = true,
  className = '',
}: FirstContactLogoProps) {
  return (
    <motion.div
      whileHover={animated ? { scale: 1.08, rotate: 4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className={`inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 48 48"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fc-planet-grad" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6C8CFF" />
            <stop offset="100%" stopColor="#36D9D0" />
          </linearGradient>
          <linearGradient id="fc-orbit-grad" x1="4" y1="30" x2="44" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B78AFF" />
            <stop offset="50%" stopColor="#36D9D0" />
            <stop offset="100%" stopColor="#6C8CFF" />
          </linearGradient>
          <radialGradient id="fc-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#36D9D0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#080D1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient backing */}
        <circle cx="24" cy="24" r="22" fill="url(#fc-glow)" />

        {/* Back arc of orbit */}
        <path
          d="M9.5 31.5C6.5 28.2 10.5 21 19 16.5C27.5 12 36.5 11.2 39.5 14.5"
          stroke="url(#fc-orbit-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Planet core */}
        <circle
          cx="24"
          cy="24"
          r="11"
          fill="#111A30"
          stroke="url(#fc-planet-grad)"
          strokeWidth="2.2"
        />

        {/* Stylized horizon curve inside planet */}
        <path
          d="M14.5 26.5C18 23.5 22.5 22.5 27.5 23.5C30.2 24 32.5 25 34.2 26.2"
          stroke="#36D9D0"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Contact bridge / signal arc across front */}
        <path
          d="M8.5 31C11.5 34.5 20.5 33.5 29 29C37.5 24.5 42.5 17.8 39.5 14.5"
          stroke="url(#fc-orbit-grad)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Human node (bottom-left) */}
        <circle cx="11" cy="30" r="3" fill="#6C8CFF" stroke="#080D1C" strokeWidth="1.2" />

        {/* Alien visitor node (top-right) */}
        <motion.circle
          cx="37"
          cy="15"
          r="3.2"
          fill="#36D9D0"
          stroke="#080D1C"
          strokeWidth="1.2"
          animate={animated ? { scale: [1, 1.22, 1], opacity: [0.9, 1, 0.9] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Signal pulse ring around alien visitor */}
        <motion.circle
          cx="37"
          cy="15"
          r="5.5"
          stroke="#36D9D0"
          strokeWidth="1.2"
          fill="none"
          animate={animated ? { scale: [0.85, 1.45], opacity: [0.65, 0] } : undefined}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  );
}
