import { ConceptDefinition } from '../../types';

export const allConcepts: ConceptDefinition[] = [
  // Economy concepts
  {
    id: 'money-medium-of-exchange',
    moduleId: 'economy',
    title: 'Money as Exchange',
    description: 'Money is a commonly accepted medium that people use to exchange goods and services, instead of trading items directly.',
    icon: 'Coins',
  },
  {
    id: 'goods-have-prices',
    moduleId: 'economy',
    title: 'Prices and Value',
    description: 'Every good or service has a price — a number that tells you how much money is needed to obtain it.',
    icon: 'Tag',
  },
  {
    id: 'spending-reduces-resources',
    moduleId: 'economy',
    title: 'Spending and Budgeting',
    description: 'When you spend money, your available resources decrease. You cannot buy everything if your funds are limited.',
    icon: 'TrendingDown',
  },
  {
    id: 'saving-for-future',
    moduleId: 'economy',
    title: 'Saving Money',
    description: 'Saving means keeping some money for future needs instead of spending it all now.',
    icon: 'PiggyBank',
  },

  // Communication concepts
  {
    id: 'communication-transfers-meaning',
    moduleId: 'communication',
    title: 'Communication',
    description: 'Communication is how people share information, ideas, and feelings with each other using words, gestures, or symbols.',
    icon: 'MessageCircle',
  },
  {
    id: 'context-changes-meaning',
    moduleId: 'communication',
    title: 'Context and Meaning',
    description: 'The same words can mean different things depending on the situation. Context helps us understand the true meaning.',
    icon: 'Languages',
  },
  {
    id: 'greetings-and-interaction',
    moduleId: 'communication',
    title: 'Greetings',
    description: 'Greetings like "Good morning" are social rituals that help people start friendly interactions.',
    icon: 'HandMetal',
  },
  {
    id: 'politeness-and-gratitude',
    moduleId: 'communication',
    title: 'Politeness and Gratitude',
    description: 'Saying "thank you" and being polite helps maintain positive social relationships between people.',
    icon: 'Heart',
  },

  // Daily Life concepts
  {
    id: 'shared-rules',
    moduleId: 'daily-life',
    title: 'Social Rules',
    description: 'Shared rules help people live together safely and fairly. Everyone follows the same guidelines.',
    icon: 'Scale',
  },
  {
    id: 'transportation-safety',
    moduleId: 'daily-life',
    title: 'Transportation Safety',
    description: 'Traffic lights and road rules help people move safely. Red means stop, green means go when it is safe.',
    icon: 'TrafficCone',
  },
  {
    id: 'education-and-learning',
    moduleId: 'daily-life',
    title: 'Education',
    description: 'Humans go to school to learn knowledge and develop skills that help them in life and work.',
    icon: 'GraduationCap',
  },
  {
    id: 'employment-and-work',
    moduleId: 'daily-life',
    title: 'Employment',
    description: 'People perform work to provide useful services or create products, often receiving money in return.',
    icon: 'Briefcase',
  },
  {
    id: 'cooperation',
    moduleId: 'daily-life',
    title: 'Cooperation',
    description: 'People work together because some tasks are easier and more successful when shared.',
    icon: 'Users',
  },
];

export function getConceptById(id: string): ConceptDefinition | undefined {
  return allConcepts.find((c) => c.id === id);
}

export function getConceptsByModule(moduleId: string): ConceptDefinition[] {
  return allConcepts.filter((c) => c.moduleId === moduleId);
}
