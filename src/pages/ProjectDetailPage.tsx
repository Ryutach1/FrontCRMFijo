import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Badge, Button, Card, CardHeader, Checkbox, Field, Input, MessageBar, MessageBarBody, MessageBarTitle, ProgressBar, Skeleton, SkeletonItem, Tab, TabList, Text, Textarea, Title1 } from '@fluentui/react-components';
import { AddRegular, ArrowLeftRegular, ArrowRightRegular, CheckmarkRegular, ClockRegular, DocumentRegular, MailRegular, PeopleRegular, ShieldCheckmarkRegular } from '@fluentui/react-icons';
import { api } from '../api';
import { SimulatedFileUpload } from '../components/SimulatedFileUpload';
import { SgaStageTimeline } from '../components/SgaStageTimeline';
import { StatusBadge } from '../components/StatusBadge';
import type { ChecklistItem, ContractType, Project } from '../types/project';
import { SGA_STAGES, stageIndex, type StageId } from '../types/sgaStage';

type DetailTab = 'activity' | 'documents' | 'checklist';

const formatCurrency = (amount: number): string => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(amount);
const formatDate = (date: string): string => new Date(date).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' });

export function ProjectDetailPage() {
  const navigate = useNavigate();
  const { projectId = '' } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<DetailTab>('activity');
  const [comment, setComment] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [actionError, setActionError] = useState('');
  const [proposalNote, setProposalNote] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setProject(await api.getProject(projectId));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo cargar el proyecto.');
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => { void load(); }, [load]);

  const update = useCallback(async (changes: Partial<Project>, message?: string) => {
    if (!project) return;
    setActionError('');
    try {
      const updated = await api.updateProject(project.id, changes);
      setProject(updated);
      if (message) setActionMessage(message);
      return updated;
    } catch (reason) {
      setActionError(reason instanceof Error ? reason.message : 'No se pudo actualizar el proyecto.');
      return undefined;
    }
  }, [project]);

  const advance = useCallback(async (stageId: StageId, message: string, changes: Partial<Project> = {}) => {
    const progress = stageId === 'solot' ? 100 : Math.min(93, Math.round((stageIndex(stageId) / 8) * 100));
    return update({ ...changes, stageId, stageStatus: stageId === 'solot' ? 'completed' : 'in-progress', progress }, message);
  }, [update]);

  async function sendProposal() {
    if (!project) return;
    const sentAt = new Date().toISOString();
    const note = proposalNote.trim();
    await api.addComment(project.id, `Propuesta enviada por correo${note ? `: ${note}` : ''}`, project.owner);
    await advance('customer-response', 'Propuesta enviada por correo al cliente.', { proposalSentAt: sentAt, clientDecision: 'pendiente' });
    const reloaded = await api.getProject(project.id);
    if (reloaded) setProject(reloaded);
  }

  async function decideProposal(decision: 'aceptada' | 'rechazada' | 'reformular') {
    if (!project) return;
    const text = decision === 'aceptada' ? 'Cliente aceptó la propuesta.' : decision === 'rechazada' ? 'Cliente rechazó la propuesta; requiere reformulación.' : 'Cliente solicitó reformular la propuesta.';
    await api.addComment(project.id, text, project.owner);
    if (decision === 'aceptada') {
      await advance('contract', text, { clientDecision: decision });
    } else {
      await update({ clientDecision: decision, stageId: 'proposal', stageStatus: decision === 'rechazada' ? 'blocked' : 'in-progress', progress: Math.max(40, project.progress - 8) }, text);
    }
    const reloaded = await api.getProject(project.id);
    if (reloaded) setProject(reloaded);
  }

  async function addComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!project || !comment.trim()) return;
    try {
      await api.addComment(project.id, comment.trim(), project.owner);
      setComment('');
      setProject(await api.getProject(project.id));
      setActionMessage('Comentario agregado a la actividad de esta sesión.');
      setActionError('');
    } catch (reason) {
      setActionError(reason instanceof Error ? reason.message : 'No se pudo agregar el comentario.');
    }
  }

  async function changeContract(type: ContractType) {
    if (!project) return;
    const changes: Partial<Project> = {
      contractType: type,
      legalReview: type === 'modificado' ? 'pendiente' : 'no-aplica',
      checklist: project.checklist.map((item) => item.id === 'legal' ? { ...item, status: type === 'modificado' ? 'pendiente' : 'condicional', note: type === 'modificado' ? 'Revisión requerida antes de liberar.' : 'No aplica para contrato estándar.' } : item),
    };
    await update(changes, type === 'modificado' ? 'Contrato modificado: revisión Legal requerida.' : 'Contrato estándar: llenado manual del vendedor.');
  }

  async function toggleChecklist(item: ChecklistItem) {
    if (!project) return;
    const status: ChecklistItem['status'] = item.status === 'completado' ? 'pendiente' : 'completado';
    const checklist = project.checklist.map((current) => current.id === item.id ? { ...current, status } : current);
    await update({ checklist }, `${item.label}: ${status === 'completado' ? 'completado' : 'pendiente'}.`);
  }

  async function addFile(file: File) {
    if (!project) return;
    await api.addFile(project.id, { name: file.name, size: file.size });
    setProject(await api.getProject(project.id));
    setActionMessage(`${file.name} agregado a la lista local de documentos.`);
  }

  async function approveLegal() {
    if (!project) return;
    const checklist = project.checklist.map((item) => item.id === 'legal' ? { ...item, status: 'completado' as const, note: 'Revisión Legal aprobada en la demo.' } : item);
    await update({ legalReview: 'aprobada', checklist }, 'Revisión Legal aprobada en la demostración.');
  }

  async function moveToHabilitation() {
    if (!project) return;
    const checklist = project.checklist.map((item) => ['contract', 'signature'].includes(item.id) ? { ...item, status: 'completado' as const, note: 'Registrado manualmente en la demo.' } : item);
    await advance('habilitation', 'Contrato y firma registrados; proyecto enviado a Mesa.', { checklist });
  }

  async function releaseSolot() {
    if (!project || !window.confirm('¿Liberar SOLOT en esta demostración? La acción completa el flujo local.')) return;
    await advance('solot', 'SOLOT liberada en la demostración.');
  }

  const checklistCount = useMemo(() => project?.checklist.filter((item) => item.status === 'completado').length ?? 0, [project]);
  const checklistReady = Boolean(project && project.checklist.filter((item) => item.id !== 'legal' || project.legalReview !== 'no-aplica').every((item) => item.status === 'completado' || item.status === 'condicional'));

  if (loading) return <Card className="loading-card"><Skeleton><SkeletonItem /><SkeletonItem /><SkeletonItem /></Skeleton><Text className="muted-copy">Cargando proyecto…</Text></Card>;
  if (error) return <MessageBar intent="error"><MessageBarBody><MessageBarTitle>No se pudo cargar el proyecto</MessageBarTitle>{error}<Button onClick={() => void load()}>Reintentar</Button></MessageBarBody></MessageBar>;
  if (!project) return <Card className="empty-card"><DocumentRegular className="empty-icon" /><Text as="h2" size={500} weight="semibold">Proyecto no encontrado</Text><Text className="muted-copy">Puede que el estado de demostración se haya reiniciado.</Text><Button appearance="primary" onClick={() => navigate('/projects')}>Volver a proyectos</Button></Card>;

  const currentStage = SGA_STAGES.find((stage) => stage.id === project.stageId);
  const stagePosition = stageIndex(project.stageId);

  return (
    <div className="page-content detail-page">
      <div className="page-heading detail-heading">
        <div><Text className="eyebrow">{project.id} · {project.customer}</Text><Title1>{project.name}</Title1><div className="heading-meta"><Text>Canal {project.channel}</Text><StatusBadge project={project} /></div></div>
        <Button onClick={() => navigate('/projects')} appearance="secondary" icon={<ArrowLeftRegular />}>Volver a proyectos</Button>
      </div>

      <SgaStageTimeline current={project.stageId} skippedPrefactibility={project.viabilityRoute === 'terceros-pm-pilar'} progress={project.progress} />
      <div className="detail-grid">
        <section className="detail-primary">
          {actionMessage && <MessageBar intent="success" className="action-feedback"><MessageBarBody>{actionMessage}</MessageBarBody></MessageBar>}
          {actionError && <MessageBar intent="error" className="action-feedback"><MessageBarBody>{actionError}</MessageBarBody></MessageBar>}
          <StageActionCard
            project={project}
            stagePosition={stagePosition}
            onAdvance={advance}
            onUpdate={update}
            onSendProposal={() => void sendProposal()}
            onDecision={(decision) => void decideProposal(decision)}
            onContract={(type) => void changeContract(type)}
            onLegalApprove={() => void approveLegal()}
            onMoveToHabilitation={() => void moveToHabilitation()}
            onReleaseSolot={() => void releaseSolot()}
            checklistReady={checklistReady}
            proposalNote={proposalNote}
            onProposalNoteChange={setProposalNote}
          />
          {project.stageId === 'habilitation' || project.stageId === 'solot' ? (
            <Card className="checklist-card" id="checklist">
              <CardHeader header={<Text as="h2" size={500} weight="semibold">Checklist de habilitación</Text>} description={`${checklistCount} de ${project.checklist.length} elementos completados`} />
              <div className="checklist-items">
                {project.checklist.map((item) => <ChecklistRow key={item.id} item={item} onToggle={() => void toggleChecklist(item)} />)}
              </div>
              <Text className="muted-copy">Cada ítem mantiene responsable, estado y observación. La revisión Legal solo es obligatoria para contrato modificado.</Text>
            </Card>
          ) : null}
          <Card className="activity-card">
            <TabList selectedValue={tab} onTabSelect={(_, data) => setTab(data.value as DetailTab)}>
              <Tab value="activity" icon={<ClockRegular />}>Actividad</Tab><Tab value="documents" icon={<DocumentRegular />}>Documentos</Tab><Tab value="checklist" icon={<CheckmarkRegular />}>Checklist</Tab>
            </TabList>
            {tab === 'activity' && <div className="tab-content">
              <div className="section-heading"><Text as="h2" size={500} weight="semibold">Actividad reciente</Text><Badge appearance="tint">{project.comments.length} notas</Badge></div>
              <form className="comment-form" onSubmit={(event) => void addComment(event)}>
                <Field label="Agregar comentario"><Textarea value={comment} onChange={(_, data) => setComment(data.value)} placeholder="Registra un acuerdo o próximo paso…" resize="vertical" /></Field>
                <Button type="submit" appearance="secondary" icon={<AddRegular />} disabled={!comment.trim()}>Agregar comentario</Button>
              </form>
              <div className="activity-list">{project.comments.map((item) => <article className="activity-entry" key={item.id}><span className="activity-marker"><PeopleRegular /></span><div><Text weight="semibold">{item.author}</Text><Text className="activity-date">{new Date(item.createdAt).toLocaleString('es-CL')}</Text><Text>{item.message}</Text></div></article>)}</div>
              {project.comments.length === 0 && <Text className="muted-copy">Aún no hay actividad. Agrega el primer comentario.</Text>}
            </div>}
            {tab === 'documents' && <div className="tab-content">
              <div className="section-heading"><Text as="h2" size={500} weight="semibold">Documentos de la sesión</Text><Badge appearance="tint">{project.files.length} archivos</Badge></div>
              <SimulatedFileUpload onFile={(file) => void addFile(file)} />
              <div className="document-list">{project.files.map((file) => <div className="document-row" key={file.id}><DocumentRegular /><div><Text weight="semibold">{file.name}</Text><Text className="muted-copy">{(file.size / 1024).toFixed(0)} KB · {new Date(file.createdAt).toLocaleDateString('es-CL')}</Text></div><Badge appearance="tint" color="success">En sesión</Badge></div>)}</div>
              {project.files.length === 0 && <Text className="muted-copy">Todavía no se adjuntan archivos a este proyecto.</Text>}
            </div>}
            {tab === 'checklist' && <div className="tab-content"><Text as="h2" size={500} weight="semibold">Estado de habilitación</Text><Text className="muted-copy">El detalle de cada requisito se actualiza en la tarjeta de checklist de Mesa.</Text>{project.checklist.map((item) => <ChecklistRow key={item.id} item={item} onToggle={() => void toggleChecklist(item)} />)}</div>}
          </Card>
        </section>
        <aside className="detail-aside">
          <Card className="summary-card">
            <CardHeader header={<Text as="h2" size={500} weight="semibold">Resumen del proyecto</Text>} />
            <SummaryItem label="Monto referencial" value={formatCurrency(project.amount)} />
            <SummaryItem label="Viabilidad" value={project.viabilityRoute === 'medios-propios' ? 'Medios propios' : project.viabilityRoute === 'terceros-pm-pilar' ? 'Terceros · PM Pilar' : 'Por definir'} />
            <SummaryItem label="Responsable" value={project.owner} />
            <SummaryItem label="Oportunidad CRM" value={project.crmOpportunityId} />
            <SummaryItem label="Etapa actual" value={currentStage?.label ?? '—'} />
            <SummaryItem label="Última actualización" value={formatDate(project.updatedAt)} />
            <div className="summary-progress"><div className="section-heading"><Text>Avance</Text><Text weight="semibold">{project.progress}%</Text></div><ProgressBar value={project.progress / 100} /></div>
          </Card>
          <Card className="next-action-card">
            <CardHeader image={<span className="next-icon"><ArrowRightRegular /></span>} header={<Text weight="semibold">Próximo paso</Text>} description={nextStep(project)} />
          </Card>
          <VerificationCard project={project} />
          {project.viabilityRoute === 'medios-propios' && <Card className="regions-card"><CardHeader header={<Text weight="semibold">Cobertura de prefactibilidad</Text>} /><div className="region-tags">{['Norte', 'Centro', 'Metropolitana', 'Sur', 'Austral'].map((region) => <Badge key={region} appearance="tint" color={project.regions.includes(region) ? 'success' : 'subtle'}>{region}</Badge>)}</div>{project.prefactibilityDeadline && <Text className="muted-copy">Plazo demo: {formatDate(project.prefactibilityDeadline)} · 3 días desde asignación RM</Text>}</Card>}
        </aside>
      </div>
    </div>
  );
}

function StageActionCard(props: {
  project: Project;
  stagePosition: number;
  onAdvance: (stage: StageId, message: string, changes?: Partial<Project>) => Promise<Project | undefined>;
  onUpdate: (changes: Partial<Project>, message?: string) => Promise<Project | undefined>;
  onSendProposal: () => void;
  onDecision: (decision: 'aceptada' | 'rechazada' | 'reformular') => void;
  onContract: (type: ContractType) => void;
  onLegalApprove: () => void;
  onMoveToHabilitation: () => void;
  onReleaseSolot: () => void;
  checklistReady: boolean;
  proposalNote: string;
  onProposalNoteChange: (value: string) => void;
}) {
  const { project } = props;
  return (
    <Card className="stage-action-card">
      <CardHeader header={<div><Text className="eyebrow">ETAPA {props.stagePosition + 1} DE 9</Text><Text as="h2" size={600} weight="semibold">{SGA_STAGES[props.stagePosition]?.label}</Text></div>} description="Acciones de demostración · los cambios viven en memoria" />
      {project.stageId === 'creation' && <div className="stage-action-body"><Text>Ficha inicial creada. El siguiente paso es enviar la oportunidad a revisión crediticia.</Text><Button appearance="primary" icon={<ArrowRightRegular />} onClick={() => void props.onAdvance('credit', 'Proyecto enviado a aprobación de crédito.', { progress: 18 })}>Enviar a Crédito</Button></div>}
      {project.stageId === 'credit' && <div className="stage-action-body"><Badge appearance="tint" color={project.stageStatus === 'blocked' ? 'warning' : 'informative'}>{project.stageStatus === 'blocked' ? 'Observado · requiere antecedentes' : 'Pendiente de revisión'}</Badge><Text>Responsable: equipo de Crédito. Selecciona un resultado para continuar la demo.</Text><div className="action-buttons"><Button appearance="primary" onClick={() => void props.onAdvance('viability', 'Crédito aprobado; habilitada selección de viabilidad.', { stageStatus: 'completed', progress: 30 })}>Registrar crédito aprobado</Button><Button appearance="secondary" onClick={() => void props.onUpdate({ stageStatus: 'blocked' }, 'Crédito observado: queda pendiente de antecedentes.')}>Marcar observado</Button></div></div>}
      {project.stageId === 'viability' && <div className="stage-action-body"><Text>Elige una sola ruta comercial. La selección determina las etapas disponibles.</Text><div className="route-choice-grid">
        <button type="button" className={`route-choice${project.viabilityRoute === 'medios-propios' ? ' selected' : ''}`} onClick={() => void props.onUpdate({ viabilityRoute: 'medios-propios', prefactibilityDeadline: new Date(Date.now() + 3 * 86400000).toISOString(), regions: ['Norte', 'Centro', 'Metropolitana', 'Sur', 'Austral'] }, 'Ruta seleccionada: medios propios; prefactibilidad por 3 días en 5 regiones.')}>
          <span className="choice-icon"><ShieldCheckmarkRegular /></span><Text weight="semibold">Medios propios</Text><Text className="muted-copy">Enlace a SGA · requiere prefactibilidad de 3 días.</Text><Badge appearance="tint" color="brand">5 regiones</Badge>
        </button>
        <button type="button" className={`route-choice${project.viabilityRoute === 'terceros-pm-pilar' ? ' selected' : ''}`} onClick={() => void props.onUpdate({ viabilityRoute: 'terceros-pm-pilar', prefactibilityDeadline: null, regions: [] }, 'Ruta seleccionada: terceros con gestión de PM Pilar.')}>
          <span className="choice-icon"><PeopleRegular /></span><Text weight="semibold">Terceros · PM Pilar</Text><Text className="muted-copy">Gestión de proyecto por PM Pilar; omite prefactibilidad propia.</Text><Badge appearance="tint">Ruta excluyente</Badge>
        </button>
      </div>
      {project.viabilityRoute && <Button appearance="primary" icon={<ArrowRightRegular />} onClick={() => project.viabilityRoute === 'medios-propios' ? void props.onAdvance('prefactibility', 'Inicio de prefactibilidad y asignación RM.', { progress: 40 }) : void props.onAdvance('proposal', 'Ruta PM Pilar lista; prefactibilidad omitida.', { progress: 45 })}>Continuar por {project.viabilityRoute === 'medios-propios' ? 'prefactibilidad' : 'propuesta'}</Button>}
      </div>}
      {project.stageId === 'prefactibility' && <div className="stage-action-body">
        <div className="prefactibility-banner"><ClockRegular /><div><Text weight="semibold">Temporizador mock · 3 días</Text><Text className="muted-copy">Responsable RM · cobertura de 5 regiones</Text></div><Badge appearance="tint" color="warning">{project.prefactibilityDeadline ? `${Math.max(0, Math.ceil((new Date(project.prefactibilityDeadline).getTime() - Date.now()) / 86400000))} días` : '3 días'}</Badge></div>
        <div className="region-tags">{['Norte', 'Centro', 'Metropolitana', 'Sur', 'Austral'].map((region) => <Badge key={region} appearance="tint" color="success">{region}</Badge>)}</div>
        <Field label="Observaciones de cobertura"><Textarea placeholder="Cobertura, restricciones y observaciones…" /></Field>
        <Button appearance="primary" icon={<ArrowRightRegular />} onClick={() => void props.onAdvance('proposal', 'Prefactibilidad completada para las cinco regiones.', { progress: 48 })}>Completar prefactibilidad</Button>
      </div>}
      {(project.stageId === 'proposal' || project.stageId === 'customer-response') && <div className="stage-action-body">
        <div className="proposal-status"><MailRegular /><div><Text weight="semibold">{project.proposalSentAt ? `Propuesta enviada · ${new Date(project.proposalSentAt).toLocaleString('es-CL')}` : 'Prepara la cartilla o cotizador'}</Text><Text className="muted-copy">La acción simula el envío de correo; no se contacta a un cliente real.</Text></div></div>
        {project.clientDecision === 'rechazada' && <MessageBar intent="warning"><MessageBarBody><MessageBarTitle>Propuesta rechazada</MessageBarTitle>El proyecto volvió a reformulación en esta misma etapa. Conservamos el historial de la decisión.</MessageBarBody></MessageBar>}
        {project.clientDecision === 'reformular' && <MessageBar intent="info"><MessageBarBody>Reformulación solicitada. Ajusta la oferta y envíala nuevamente.</MessageBarBody></MessageBar>}
        <Field label="Nota para el correo de demostración"><Input value={props.proposalNote} onChange={(_, data) => props.onProposalNoteChange(data.value)} placeholder="Resumen de la oferta enviada" /></Field>
        <div className="action-buttons"><Button appearance="primary" icon={<MailRegular />} onClick={props.onSendProposal}>Enviar propuesta por correo</Button>
          {(project.stageId === 'customer-response' || project.clientDecision !== 'pendiente') && <>
            <Button appearance="secondary" onClick={() => props.onDecision('aceptada')}>Registrar aceptación</Button>
            <Button appearance="secondary" onClick={() => props.onDecision('rechazada')}>Registrar rechazo</Button>
            <Button appearance="subtle" onClick={() => props.onDecision('reformular')}>Solicitar reformulación</Button>
          </>}
        </div>
        {project.proposalSentAt && <Badge appearance="tint" color="brand">Última propuesta registrada · {project.clientDecision}</Badge>}
      </div>}
      {project.stageId === 'contract' && <div className="stage-action-body">
        <Text>Selecciona el tratamiento contractual. La revisión Legal se activa solamente para la versión modificada.</Text>
        <div className="contract-options">
          <Button appearance={project.contractType === 'estandar' ? 'primary' : 'secondary'} onClick={() => props.onContract('estandar')}>Contrato estándar · llenado manual</Button>
          <Button appearance={project.contractType === 'modificado' ? 'primary' : 'secondary'} onClick={() => props.onContract('modificado')}>Contrato modificado · revisión Legal</Button>
        </div>
        {project.contractType === 'modificado' && <MessageBar intent={project.legalReview === 'aprobada' ? 'success' : 'warning'}><MessageBarBody>{project.legalReview === 'aprobada' ? 'Legal aprobó la modificación.' : 'Revisión Legal pendiente antes de continuar.'}</MessageBarBody></MessageBar>}
        {project.contractType === 'modificado' && project.legalReview !== 'aprobada' && <Button appearance="secondary" onClick={props.onLegalApprove}>Registrar aprobación Legal (demo)</Button>}
        {project.contractType && <Button appearance="primary" icon={<ArrowRightRegular />} disabled={project.contractType === 'modificado' && project.legalReview !== 'aprobada'} onClick={props.onMoveToHabilitation}>Registrar contrato y firmas</Button>}
        <Text className="muted-copy">Completa manualmente los datos del contrato estándar o adjunta las versiones y anexos simulados.</Text>
      </div>}
      {project.stageId === 'habilitation' && <div className="stage-action-body"><Text>Completa la oferta, el alcance técnico, viabilidad, crédito, contrato, firmas y validación de Mesa. La revisión Legal es condicional para contrato estándar.</Text><Button appearance="primary" disabled={!props.checklistReady} icon={<ArrowRightRegular />} onClick={() => void props.onAdvance('solot', 'Checklist validado; listo para liberar SOLOT.', { progress: 92 })}>Validar Mesa y preparar SOLOT</Button>{!props.checklistReady && <Text className="muted-copy">Completa primero los requisitos obligatorios del checklist.</Text>}</div>}
      {project.stageId === 'solot' && <div className="stage-action-body"><div className="solot-ready"><ShieldCheckmarkRegular /><div><Text weight="semibold">{project.stageStatus === 'completed' ? 'SOLOT liberada' : 'Precondiciones de liberación'}</Text><Text className="muted-copy">{project.stageStatus === 'completed' ? 'El flujo de demostración está completo.' : 'Checklist y decisiones comerciales listos para revisión final.'}</Text></div></div><Button appearance="primary" disabled={project.stageStatus === 'completed'} onClick={props.onReleaseSolot}>Liberar SOLOT (demo)</Button></div>}
    </Card>
  );
}

function ChecklistRow({ item, onToggle }: { item: ChecklistItem; onToggle: () => void }) {
  return <div className={`checklist-row${item.status === 'completado' ? ' checklist-done' : ''}`}>
    {item.status === 'condicional' ? <span className="checklist-condition"><CheckmarkRegular /></span> : <Checkbox checked={item.status === 'completado'} onChange={onToggle} aria-label={`${item.status === 'completado' ? 'Marcar pendiente' : 'Completar'}: ${item.label}`} />}
    <div className="checklist-copy"><Text weight="semibold">{item.label}</Text><Text className="muted-copy">{item.note}</Text></div>
    <div className="checklist-owner"><Text>{item.owner}</Text><Badge appearance="tint" color={item.status === 'completado' ? 'success' : item.status === 'condicional' ? 'subtle' : 'warning'}>{item.status === 'completado' ? 'Listo' : item.status === 'condicional' ? 'Condicional' : 'Pendiente'}</Badge></div>
  </div>;
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return <div className="summary-item"><Text className="muted-copy">{label}</Text><Text weight="semibold">{value}</Text></div>;
}

function VerificationCard({ project }: { project: Project }) {
  const position = stageIndex(project.stageId);
  const siiValidated = position >= stageIndex('contract');
  const boValidated = position >= stageIndex('habilitation');
  const paymentValidated = position >= stageIndex('customer-response') && project.clientDecision === 'aceptada';
  const checks = [
    { label: 'Validando con SII', validated: siiValidated },
    { label: 'Validando con BackOffice / BO', validated: boValidated },
    { label: 'Validando estado de compra en portal de pago', validated: paymentValidated },
  ];

  return (
    <Card className="verification-card">
      <CardHeader header={<Text weight="semibold">Verificaciones externas</Text>} description="Placeholders visuales · no ejecutan servicios reales" />
      {checks.map((check) => (
        <div className="verification-row" key={check.label}>
          <span className={`verification-dot${check.validated ? ' validated' : ''}`} />
          <Text className="muted-copy">{check.validated ? check.label.replace('Validando', 'Validación completada') : check.label}</Text>
          <Badge appearance="tint" color={check.validated ? 'success' : 'warning'}>{check.validated ? 'Completada' : 'En espera'}</Badge>
        </div>
      ))}
    </Card>
  );
}

function nextStep(project: Project): string {
  if (project.stageId === 'proposal' && project.clientDecision === 'rechazada') return 'Reformular la oferta y reenviar propuesta al cliente.';
  if (project.stageId === 'proposal' || project.stageId === 'customer-response') return 'Registrar respuesta del cliente a la propuesta.';
  if (project.stageId === 'habilitation') return 'Completar checklist y adjuntar anexo técnico.';
  if (project.stageId === 'contract' && project.legalReview === 'pendiente') return 'Obtener aprobación Legal del contrato modificado.';
  if (project.stageId === 'solot') return 'Revisar precondiciones y liberar SOLOT.';
  return `Avanzar a ${SGA_STAGES[stageIndex(project.stageId) + 1]?.label ?? 'la siguiente etapa'}.`;
}
