import { Badge } from '@fluentui/react-components';
import type { Project } from '../types/project';
import { SGA_STAGES } from '../types/sgaStage';

const statusColor = (project: Project): 'success' | 'warning' | 'informative' | 'danger' => {
  if (project.stageStatus === 'blocked') return 'danger';
  if (project.stageId === 'habilitation' || project.stageId === 'credit') return 'warning';
  return project.stageStatus === 'completed' ? 'success' : 'informative';
};

export function StatusBadge({ project }: { project: Project }) {
  const stage = SGA_STAGES.find((item) => item.id === project.stageId);
  return <Badge appearance="tint" color={statusColor(project)}>{stage?.label ?? 'Etapa pendiente'}</Badge>;
}
