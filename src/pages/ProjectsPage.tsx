import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge, Button, Card, Field, Input, MessageBar, MessageBarBody, MessageBarTitle, ProgressBar, Select, Skeleton, SkeletonItem, Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow, Text, Title1 } from '@fluentui/react-components';
import { AddRegular, ArrowRightRegular, ChartMultipleRegular, ClockRegular, SearchRegular, ShieldCheckmarkRegular, TableRegular } from '@fluentui/react-icons';
import { motion } from 'framer-motion';
import { api } from '../api';
import { StatusBadge } from '../components/StatusBadge';
import type { Project } from '../types/project';
import { SGA_STAGES } from '../types/sgaStage';

const demoUseCases = [
  { number: '1', title: 'Alta y aprobación crediticia', description: 'Crear una oportunidad Claro y demostrar la revisión de Crédito y los antecedentes asociados.', projectId: 'SGA-2026-0124', stage: 'Crédito observado', statusColor: 'warning' as const },
  { number: '2', title: 'Viabilidad por medios propios', description: 'Seleccionar ruta propia, mostrar RM, 5 regiones y el plazo de previabilidad de 3 días.', projectId: 'SGA-2026-0138', stage: 'Prefactibilidad', statusColor: 'brand' as const },
  { number: '3', title: 'Viabilidad por PM Pilar', description: 'Recorrer la ruta excluyente de terceros y omitir automáticamente la prefactibilidad propia.', projectId: 'SGA-2026-0142', stage: 'PM Pilar', statusColor: 'informative' as const },
  { number: '4', title: 'Reformulación de propuesta', description: 'Enviar cotizador por correo y mostrar aceptación, rechazo o reformulación del cliente.', projectId: 'SGA-2026-0148', stage: 'Respuesta cliente', statusColor: 'warning' as const },
  { number: '5', title: 'Contrato y revisión Legal', description: 'Comparar contrato estándar con un contrato modificado que requiere aprobación Legal.', projectId: 'SGA-2026-0131', stage: 'Contrato', statusColor: 'brand' as const },
  { number: '6', title: 'Mesa y liberación SOLOT', description: 'Completar checklist, validar consistencia documental y liberar la SOLOT en la demo.', projectId: 'SGA-2026-0152', stage: 'Habilitación', statusColor: 'success' as const },
];

export function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('recent');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setProjects(await api.listProjects());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Error al cargar proyectos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('es');
    return projects
      .filter((project) => stageFilter === 'all' || project.stageId === stageFilter || project.stageStatus === stageFilter)
      .filter((project) => !normalized || [project.name, project.customer, project.channel, project.owner, project.stageId, SGA_STAGES.find((stage) => stage.id === project.stageId)?.label ?? ''].some((value) => value.toLocaleLowerCase('es').includes(normalized)))
      .sort((a, b) => sortOrder === 'name' ? a.name.localeCompare(b.name, 'es') : b.updatedAt.localeCompare(a.updatedAt));
  }, [projects, query, stageFilter, sortOrder]);

  const activeCount = projects.length;
  const reviewCount = projects.filter((project) => project.stageId === 'credit' || project.stageId === 'prefactibility').length;
  const averageProgress = activeCount ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / activeCount) : 0;
  const habilitationCount = projects.filter((project) => project.stageId === 'habilitation').length;

  return (
    <div className="page-content">
      <section className="dashboard-hero">
        <svg className="hero-mesh" aria-hidden="true" viewBox="0 0 800 400" preserveAspectRatio="none">
          <defs><radialGradient id="mesh-a" cx="0%" cy="0%" r="80%"><stop offset="0%" stopColor="#ffffff" stopOpacity=".28" /><stop offset="100%" stopColor="#ffffff" stopOpacity="0" /></radialGradient><radialGradient id="mesh-b" cx="100%" cy="100%" r="80%"><stop offset="0%" stopColor="#7e0b12" stopOpacity=".45" /><stop offset="100%" stopColor="#7e0b12" stopOpacity="0" /></radialGradient></defs>
          <rect width="800" height="400" fill="url(#mesh-a)" /><rect width="800" height="400" fill="url(#mesh-b)" />
        </svg>
        <div className="hero-content">
          <Text className="hero-eyebrow"><span className="hero-dot" /> CARTERA COMERCIAL</Text>
          <Title1>Proyectos que avanzan, decisiones a la vista.</Title1>
          <Text className="hero-description">Un resumen claro de cada oportunidad, su etapa SGA y la próxima acción para mantener el flujo en movimiento.</Text>
          <div className="hero-actions">
            <Button onClick={() => navigate('/projects/new')} appearance="primary" icon={<AddRegular />}>Crear proyecto</Button>
            <Button onClick={() => document.getElementById('project-list')?.scrollIntoView({ behavior: 'smooth' })} appearance="transparent" className="hero-secondary" icon={<ArrowRightRegular />}>Explorar cartera</Button>
          </div>
        </div>
      </section>

      <section className="use-cases-section" aria-label="Casos de uso de demostración">
        <div className="section-heading">
          <div><Text className="eyebrow">RECORRIDOS GUIADOS</Text><Text as="h2" size={500} weight="semibold">Casos de uso para la demo</Text></div>
          <Text className="context-label">Claro S.A · contexto comercial</Text>
        </div>
        <div className="use-cases-grid">
          {demoUseCases.map((item) => (
            <Link key={item.number} aria-label={item.title} to={`/projects/${item.projectId}`} className="use-case-card">
              <div><span className="use-case-number">{item.number}</span><Text as="h3" size={400} weight="semibold" style={{ display: 'block', marginTop: 8 }}>{item.title}</Text><Text className="muted-copy" style={{ display: 'block', marginTop: 5 }}>{item.description}</Text></div>
              <div className="use-case-footer"><Badge appearance="tint" color={item.statusColor}>{item.stage}</Badge><ArrowRightRegular /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="kpi-grid" aria-label="Resumen de cartera">
        <KpiCard icon={<TableRegular />} label="Proyectos activos" value={String(activeCount)} note={`${SGA_STAGES.length} etapas en el flujo`} />
        <KpiCard icon={<ClockRegular />} label="En revisión" value={String(reviewCount)} note="Crédito o prefactibilidad" />
        <KpiCard icon={<ChartMultipleRegular />} label="Avance promedio" value={`${averageProgress}%`} note="Sobre nueve etapas SGA" />
        <KpiCard icon={<ShieldCheckmarkRegular />} label="Por habilitar" value={String(habilitationCount)} note="Con checklist de Mesa" />
      </section>

      <section className="filter-section">
        <div className="section-heading"><div><Text className="eyebrow">ENCUENTRA UNA OPORTUNIDAD</Text><Text as="h2" size={500} weight="semibold">Buscar y filtrar</Text></div><Text className="muted-copy">{projects.length} proyectos de ejemplo</Text></div>
        <div className="filter-controls">
          <Field label="Buscar por proyecto, cliente, canal o responsable" className="search-field">
            <Input contentBefore={<SearchRegular />} placeholder="Ej. Red Andina Telecom" value={query} onChange={(_, data) => setQuery(data.value)} />
          </Field>
          <Field label="Etapa o estado">
            <Select value={stageFilter} onChange={(event) => setStageFilter(event.currentTarget.value)}>
              <option value="all">Todas las etapas</option>
              {SGA_STAGES.map((stage) => <option value={stage.id} key={stage.id}>{stage.label}</option>)}
              <optgroup label="Estado"><option value="in-progress">En curso</option><option value="completed">Completados</option><option value="blocked">Bloqueados</option><option value="not-started">Sin iniciar</option></optgroup>
            </Select>
          </Field>
          <Field label="Ordenar por">
            <Select value={sortOrder} onChange={(event) => setSortOrder(event.currentTarget.value)}>
              <option value="recent">Última actualización</option><option value="name">Nombre del proyecto</option>
            </Select>
          </Field>
        </div>
      </section>

      <section id="project-list" className="project-list-section">
        <div className="section-heading"><div><Text className="eyebrow">SEGUIMIENTO SGA</Text><Text as="h2" size={500} weight="semibold">Cartera de proyectos</Text></div><Badge appearance="tint" color="brand">{filtered.length} resultados</Badge></div>
        {loading && <div className="loading-card" role="status" aria-label="Cargando proyectos"><Skeleton><SkeletonItem /><SkeletonItem /><SkeletonItem /></Skeleton></div>}
        {!loading && error && <MessageBar intent="error"><MessageBarBody><MessageBarTitle>No se pudo cargar la cartera</MessageBarTitle>{error} <Button appearance="subtle" onClick={() => void load()}>Reintentar</Button></MessageBarBody></MessageBar>}
        {!loading && !error && filtered.length === 0 && <Card className="empty-card"><SearchRegular className="empty-icon" /><Text as="h3" size={500} weight="semibold">{projects.length === 0 ? 'Todavía no hay proyectos en esta vista' : 'Sin coincidencias'}</Text><Text className="muted-copy">{projects.length === 0 ? 'Crea una oportunidad para comenzar el seguimiento.' : 'Prueba otro cliente, proyecto o responsable.'}</Text><Button appearance="primary" onClick={() => { if (projects.length) { setQuery(''); setStageFilter('all'); } else { navigate('/projects/new'); } }}>{projects.length === 0 ? 'Crear primer proyecto' : 'Limpiar búsqueda'}</Button></Card>}
        {!loading && !error && filtered.length > 0 && (
          <Card className="table-card">
            <div className="desktop-table">
              <Table aria-label="Cartera de proyectos" size="small">
                <TableHeader><TableRow><TableHeaderCell>Proyecto / cliente</TableHeaderCell><TableHeaderCell>Etapa SGA</TableHeaderCell><TableHeaderCell>Responsable</TableHeaderCell><TableHeaderCell>Avance</TableHeaderCell><TableHeaderCell>Actualización</TableHeaderCell></TableRow></TableHeader>
                <TableBody>{filtered.map((project) => <ProjectRow key={project.id} project={project} />)}</TableBody>
              </Table>
            </div>
            <div className="mobile-project-list">{filtered.map((project) => <ProjectMobileCard key={project.id} project={project} />)}</div>
          </Card>
        )}
      </section>
    </div>
  );
}

function KpiCard({ icon, label, value, note }: { icon: React.ReactNode; label: string; value: string; note: string }) {
  return <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.18 }}><Card className="kpi-card"><div className="kpi-label">{icon}<Text>{label}</Text></div><Text className="kpi-value">{value}</Text><Text className="muted-copy">{note}</Text></Card></motion.div>;
}

function ProjectRow({ project }: { project: Project }) {
  return <TableRow><TableCell><Link className="project-link" aria-label={project.name} to={`/projects/${project.id}`}>{project.name}</Link><Text className="table-subtitle">{project.customer} · {project.channel}</Text></TableCell><TableCell><StatusBadge project={project} /></TableCell><TableCell>{project.owner}</TableCell><TableCell><Text weight="semibold">{project.progress}%</Text><ProgressBar value={project.progress / 100} thickness="medium" /></TableCell><TableCell>{new Date(`${project.updatedAt}T12:00:00`).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })}</TableCell></TableRow>;
}

function ProjectMobileCard({ project }: { project: Project }) {
  return <Link className="mobile-project-card" to={`/projects/${project.id}`}><div><Text weight="semibold">{project.name}</Text><Text className="table-subtitle">{project.customer} · {project.owner}</Text></div><div className="mobile-project-meta"><StatusBadge project={project} /><Text weight="semibold">{project.progress}%</Text></div><ProgressBar value={project.progress / 100} /></Link>;
}
