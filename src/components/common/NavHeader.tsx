import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import FirstContactLogo from './FirstContactLogo';

interface NavHeaderProps {
  backTo?: string;
  backLabel?: string;
  title?: string;
}

export default function NavHeader({ backTo, backLabel = 'Back', title }: NavHeaderProps) {
  const location = useLocation();
  const { completedMissionCount, totalConceptCount } = useGame();

  const isArchive = location.pathname === '/archive';
  const isExplorer = location.pathname === '/explorer';

  return (
    <header className="w-full border-b border-white/10 bg-fc-bg/80 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {backTo ? (
            <div className="flex items-center gap-2.5">
              <Link to="/" className="flex items-center group" aria-label="FIRST CONTACT Home">
                <FirstContactLogo size={34} />
              </Link>
              <Link
                to={backTo}
                className="btn-ghost flex items-center gap-1.5 text-sm px-2.5 py-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">{backLabel}</span>
              </Link>
            </div>
          ) : (
            <Link to="/" className="flex items-center gap-2.5 group">
              <FirstContactLogo size={36} />
              <span className="font-heading font-bold tracking-wide text-fc-text group-hover:text-fc-accent transition-colors">
                FIRST CONTACT
              </span>
            </Link>
          )}

          {title && (
            <span className="text-sm sm:text-base font-heading font-semibold text-fc-text truncate border-l border-white/10 pl-3">
              {title}
            </span>
          )}
        </div>

        <nav className="flex items-center gap-2" aria-label="Primary navigation">
          {!isExplorer && (
            <Link
              to="/explorer"
              className="btn-ghost flex items-center gap-1.5 text-sm"
            >
              <Compass className="w-4 h-4 text-fc-accent" />
              <span className="hidden sm:inline">Explorer</span>
            </Link>
          )}
          {!isArchive && (
            <Link
              to="/archive"
              className="btn-ghost flex items-center gap-2 text-sm border border-white/10"
            >
              <BookOpen className="w-4 h-4 text-fc-accent-secondary" />
              <span>Archive</span>
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-fc-accent/20 text-fc-accent font-semibold">
                {completedMissionCount}/3
              </span>
              {totalConceptCount > 0 && (
                <span className="hidden md:inline text-xs text-fc-text-secondary">
                  ({totalConceptCount} concepts)
                </span>
              )}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
