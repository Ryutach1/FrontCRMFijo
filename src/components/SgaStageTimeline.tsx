import { Badge, Card, CardHeader, Text } from '@fluentui/react-components';
import { CheckmarkRegular, CircleRegular, ClockRegular } from '@fluentui/react-icons';
import { SGA_STAGES, stageIndex, type StageId } from '../types/sgaStage';

export function SgaStageTimeline({ current, skippedPrefactibility, progress }: { current: StageId; skippedPrefactibility: boolean; progress: number }) {
  const activeIndex = stageIndex(current);
  return (
    <Card className="timeline-card">
      <CardHeader header={<Text weight="semibold" size={500}>Avance del proceso SGA</Text>} description={<Text className="muted-copy">Etapa {activeIndex + 1} de 9 · {progress}% completado</Text>} />
      <ol className="stage-timeline" aria-label="Cronología de nueve etapas">
        {SGA_STAGES.map((stage, index) => {
          const skipped = stage.id === 'prefactibility' && skippedPrefactibility;
          const complete = index < activeIndex || (index === activeIndex && current === 'solot');
          const active = index === activeIndex;
          return (
            <li className={`timeline-item${complete ? ' done' : ''}${active ? ' current' : ''}${skipped ? ' skipped' : ''}`} key={stage.id}>
              <span className="timeline-node">{skipped ? <CircleRegular /> : complete ? <CheckmarkRegular /> : active ? <ClockRegular /> : index + 1}</span>
              <span className="timeline-label">{stage.shortLabel}</span>
              {skipped && <Badge size="small" color="subtle">Omitida</Badge>}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
