export const SGA_STAGES = [
  { id: 'creation', label: 'Creación', shortLabel: 'Creación' },
  { id: 'credit', label: 'Aprobación de crédito', shortLabel: 'Crédito' },
  { id: 'viability', label: 'Selección de viabilidad', shortLabel: 'Viabilidad' },
  { id: 'prefactibility', label: 'Prefactibilidad', shortLabel: 'Prefactibilidad' },
  { id: 'proposal', label: 'Propuesta / cotizador', shortLabel: 'Propuesta' },
  { id: 'customer-response', label: 'Respuesta del cliente', shortLabel: 'Cliente' },
  { id: 'contract', label: 'Contrato, anexos y firma', shortLabel: 'Contrato' },
  { id: 'habilitation', label: 'Mesa de Habilitación', shortLabel: 'Habilitación' },
  { id: 'solot', label: 'Liberación de SOLOT', shortLabel: 'SOLOT' },
] as const;

export type StageId = (typeof SGA_STAGES)[number]['id'];
export type StageStatus = 'not-started' | 'in-progress' | 'completed' | 'blocked';

export const stageIndex = (id: StageId): number =>
  SGA_STAGES.findIndex((stage) => stage.id === id);
