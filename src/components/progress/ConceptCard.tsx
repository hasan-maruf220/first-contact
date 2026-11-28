import {
  Coins,
  Tag,
  TrendingDown,
  PiggyBank,
  MessageCircle,
  Languages,
  HandMetal,
  Heart,
  Scale,
  TrafficCone,
  GraduationCap,
  Briefcase,
  Users,
  BookOpen,
} from 'lucide-react';
import { ConceptDefinition } from '../../types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Coins,
  Tag,
  TrendingDown,
  PiggyBank,
  MessageCircle,
  Languages,
  HandMetal,
  Heart,
  Scale,
  TrafficCone,
  GraduationCap,
  Briefcase,
  Users,
};

interface ConceptCardProps {
  concept: ConceptDefinition;
  locked?: boolean;
}

export default function ConceptCard({ concept, locked = false }: ConceptCardProps) {
  const Icon = iconMap[concept.icon] || BookOpen;

  return (
    <div
      className={`glass-panel p-4 transition-all ${
        locked ? 'opacity-50 border-white/5' : 'border-fc-accent/25 hover:border-fc-accent/50'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2.5 rounded-xl flex-shrink-0 ${
            locked ? 'bg-white/5 text-fc-text-secondary' : 'bg-fc-accent/15 text-fc-accent-secondary'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-heading font-semibold text-fc-text text-sm">
            {locked ? 'Undiscovered Concept' : concept.title}
          </h4>
          <p className="text-xs text-fc-text-secondary mt-1 leading-relaxed">
            {locked
              ? 'Complete the corresponding mission to help Zori discover this concept.'
              : concept.description}
          </p>
        </div>
      </div>
    </div>
  );
}
