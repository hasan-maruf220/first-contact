import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { GameProvider } from '../context/GameContext';
import LandingScreen from '../screens/LandingScreen';
import IntroductionScreen from '../screens/IntroductionScreen';
import ExplorerScreen from '../screens/ExplorerScreen';
import MissionScreen from '../screens/MissionScreen';
import SummaryScreen from '../screens/SummaryScreen';
import ArchiveScreen from '../screens/ArchiveScreen';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GameProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingScreen />} />
            <Route path="/introduction" element={<IntroductionScreen />} />
            <Route path="/explorer" element={<ExplorerScreen />} />
            <Route path="/mission/:id" element={<MissionScreen />} />
            <Route path="/mission/:id/summary" element={<SummaryScreen />} />
            <Route path="/archive" element={<ArchiveScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </GameProvider>
    </MotionConfig>
  );
}
