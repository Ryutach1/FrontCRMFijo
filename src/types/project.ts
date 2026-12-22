import type { StageId, StageStatus } from './sgaStage';

export type ViabilityRoute = 'medios-propios' | 'terceros-pm-pilar';
export type ClientDecision = 'pendiente' | 'aceptada' | 'rechazada' | 'reformular';
export type ContractType = 'estandar' | 'modificado';

export interface ChecklistItem {
  id: string;
  label: string;
  owner: string;
  status: 'pendiente' | 'completado' | 'condicional';
  note: string;
}

export interface ProjectComment {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface ProjectFile {
  id: string;
  name: string;
  size: number;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  customer: string;
  channel: string;
  stageId: StageId;
  stageStatus: StageStatus;
  progress: number;
  owner: string;
  updatedAt: string;
  amount: number;
  crmOpportunityId: string;
  checklist: ChecklistItem[];
  comments: ProjectComment[];
  files: ProjectFile[];
  viabilityRoute: ViabilityRoute | null;
  prefactibilityDeadline: string | null;
  clientDecision: ClientDecision;
  contractType: ContractType | null;
  proposalSentAt: string | null;
  legalReview: 'no-aplica' | 'pendiente' | 'aprobada';
  regions: string[];
}

export interface CreateProjectInput {
  name: string;
  customer: string;
  channel: string;
  owner: string;
  amount: number;
  description: string;
}

export interface DemoUser {
  name: string;
  initials: string;
  role: string;
}
