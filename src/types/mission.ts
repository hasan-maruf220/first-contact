// ─── Mission Types ───

export type MissionId = 'economy' | 'communication' | 'daily-life';

export type MissionStatus =
  | 'NOT_STARTED'
  | 'INTRODUCTION'
  | 'EXPLORATION'
  | 'INTERACTION'
  | 'FEEDBACK'
  | 'DISCOVERY'
  | 'COMPLETED';

export type ZoriExpression =
  | 'curious'
  | 'confused'
  | 'happy'
  | 'surprised'
  | 'thinking'
  | 'celebrating';

export type StepType =
  | 'dialogue'
  | 'scenario'
  | 'choice'
  | 'simulation'
  | 'feedback'
  | 'explanation'
  | 'summary';

export interface FeedbackContent {
  type: 'correct' | 'incorrect' | 'partial';
  title: string;
  explanation: string;
  zoriReaction: string;
  zoriExpression: ZoriExpression;
  hint?: string;
}

export interface Choice {
  id: string;
  text: string;
  isCorrect?: boolean;
  feedback: FeedbackContent;
}

export interface StepContent {
  zoriExpression?: ZoriExpression;
  dialogue?: string;
  narrative?: string;
  choices?: Choice[];
  simulationId?: string;
  feedback?: FeedbackContent;
  conceptIds?: string[];
}

export interface MissionStep {
  id: string;
  phase: MissionStatus;
  type: StepType;
  content: StepContent;
}

export interface MissionDefinition {
  id: MissionId;
  title: string;
  description: string;
  learningObjective: string;
  icon: string;
  color: string;
  steps: MissionStep[];
  conceptIds: string[];
}
