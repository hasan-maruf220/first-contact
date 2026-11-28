export interface ConceptDefinition {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  icon: string;
}

export interface ConceptRecord {
  conceptId: string;
  discoveredAt: number;
  missionId: string;
}
