import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { useGame } from '../context/GameContext';
import StarfieldBackground from '../components/common/StarfieldBackground';
import ZoriCharacter from '../components/character/ZoriCharacter';
import HowItWorksModal from '../components/common/HowItWorksModal';
import FirstContactLogo from '../components/common/FirstContactLogo';

export default function LandingScreen() {
  const navigate = useNavigate();
  const { state } = useGame();
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  const handleBegin = () => {
    if (state.introCompleted) {
      navigate('/explorer');
    } else {
      navigate('/introduction');
    }
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      <StarfieldBackground showEarth />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full text-center space-y-8 relative z-10"
      >
        {/* Custom Logo Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-fc-accent/30 text-xs font-heading font-semibold tracking-widest uppercase text-fc-accent-secondary"
        >
          <FirstContactLogo size={20} />
          <span>Alien Onboarding Experience</span>
        </motion.div>

        {/* Zori inside an animated orbital halo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 160, damping: 16 }}
          className="relative flex justify-center items-center py-2"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className="absolute w-56 h-56 rounded-full border border-dashed border-fc-accent/25 pointer-events-none"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-fc-accent-secondary shadow-[0_0_12px_#36D9D0]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            className="absolute w-72 h-72 rounded-full border border-fc-highlight/15 pointer-events-none"
          >
            <span className="absolute bottom-4 right-8 w-2 h-2 rounded-full bg-fc-highlight shadow-[0_0_10px_#B78AFF]" />
          </motion.div>

          <ZoriCharacter expression="curious" size="xl" />
        </motion.div>

        {/* Title & Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-4"
        >
          <h1 className="font-heading font-bold text-4xl sm:text-6xl tracking-tight text-fc-text">
            FIRST <span className="text-gradient">CONTACT</span>
          </h1>
          <p className="font-heading text-lg sm:text-xl text-fc-accent">
            Understanding Humanity
          </p>
          <p className="text-fc-text-secondary text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            An explorer from a distant civilization has arrived on Earth with zero knowledge of how humans live. Become Zori&apos;s{' '}
            <span className="text-fc-text font-medium">Human Civilization Guide</span> and teach humanity&apos;s core systems through interactive discovery.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleBegin}
            className="btn-primary flex items-center gap-2 text-base w-full sm:w-auto justify-center glow-accent"
          >
            <span>{state.introCompleted ? 'Continue Exploration' : 'Begin First Contact'}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowHowItWorks(true)}
            className="btn-secondary flex items-center gap-2 text-base w-full sm:w-auto justify-center"
          >
            <HelpCircle className="w-4 h-4" />
            <span>How It Works</span>
          </motion.button>
        </motion.div>
      </motion.div>

      <HowItWorksModal isOpen={showHowItWorks} onClose={() => setShowHowItWorks(false)} />
    </main>
  );
}
