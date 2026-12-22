import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, CardHeader, Field, Input, Select, Text, Textarea, Title1 } from '@fluentui/react-components';
import { ArrowLeftRegular, ArrowRightRegular, CheckmarkCircleRegular, PlugConnectedRegular } from '@fluentui/react-icons';
import { api } from '../api';

export function NewProjectPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('Nueva oportunidad de conectividad');
  const [customer, setCustomer] = useState('Empresa de ejemplo');
  const [channel, setChannel] = useState('Corporativo');
  const [owner, setOwner] = useState('Equipo Comercial');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('0');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !customer.trim() || !owner.trim()) {
      setError('Completa el nombre, el cliente y el responsable para crear el proyecto.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const project = await api.createProject({ name, customer, channel, owner, amount: Number(amount) || 0, description });
      navigate(`/projects/${project.id}`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo crear el proyecto.');
      setSaving(false);
    }
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div><Text className="eyebrow">CARTERA COMERCIAL</Text><Title1>Crear proyecto</Title1><Text className="muted-copy">Registra la información inicial para iniciar el flujo SGA.</Text></div>
        <Button onClick={() => navigate('/projects')} appearance="secondary" icon={<ArrowLeftRegular />}>Volver a proyectos</Button>
      </div>
      <div className="new-project-layout">
        <Card className="form-card">
          <CardHeader header={<Text as="h2" size={500} weight="semibold">Datos de la oportunidad</Text>} description="Etapa inicial: creación de proyecto / canal" />
          <form className="project-form" onSubmit={(event) => void create(event)} noValidate>
            <Field label="Nombre del proyecto" required validationMessage={!name.trim() ? 'Indica un nombre para identificar la oportunidad.' : undefined} validationState={!name.trim() ? 'error' : 'none'}>
              <Input aria-label="Nombre del proyecto" value={name} onChange={(_, data) => setName(data.value)} placeholder="Nombre breve del alcance" />
            </Field>
            <Field label="Cliente" required><Input aria-label="Cliente" value={customer} onChange={(_, data) => setCustomer(data.value)} /></Field>
            <div className="form-two-col">
              <Field label="Canal comercial"><Select value={channel} onChange={(event) => setChannel(event.currentTarget.value)}><option>Corporativo</option><option>Empresas</option><option>Directo</option><option>Canal indirecto</option></Select></Field>
              <Field label="Responsable" required><Input aria-label="Responsable" value={owner} onChange={(_, data) => setOwner(data.value)} /></Field>
            </div>
            <Field label="Monto referencial (CLP)" validationMessage="Monto ilustrativo; no se envía a un sistema externo." validationState="warning"><Input aria-label="Monto referencial (CLP)" type="number" min="0" value={amount} onChange={(_, data) => setAmount(data.value)} /></Field>
            <Field label="Descripción inicial" hint="Necesidad y alcance preliminar."><Textarea aria-label="Descripción inicial" value={description} onChange={(_, data) => setDescription(data.value)} placeholder="Describe brevemente el alcance comercial" resize="vertical" /></Field>
            {error && <Text role="alert" className="form-error">{error}</Text>}
            <div className="form-actions"><Button onClick={() => navigate('/projects')} appearance="secondary">Cancelar</Button><Button type="submit" appearance="primary" icon={<ArrowRightRegular />} iconPosition="after" disabled={saving}>{saving ? 'Creando proyecto…' : 'Crear proyecto en la demo'}</Button></div>
            <Text className="muted-copy">El registro se agrega al estado local en memoria; no se envía a un servicio.</Text>
          </form>
        </Card>
        <aside className="next-steps-column">
          <Card className="next-steps-card">
            <CardHeader header={<Text as="h2" size={500} weight="semibold">Qué ocurre después</Text>} />
            <div className="step-explainer"><span className="step-number">1</span><Text>El proyecto aparece en el listado con su canal y responsable.</Text></div>
            <div className="step-explainer"><span className="step-number">2</span><Text>El flujo comienza en creación de proyecto / canal.</Text></div>
            <div className="step-explainer"><span className="step-number">3</span><Text>Los cambios son temporales y se reinician al recargar.</Text></div>
          </Card>
          <Card className="integration-note">
            <PlugConnectedRegular className="note-icon" />
            <Text weight="semibold">Sin conexiones externas</Text>
            <Text className="muted-copy">Las integraciones CRM y SGA se proponen para una fase futura. Este formulario solo crea datos de ejemplo.</Text>
            <CheckmarkCircleRegular className="note-check" />
          </Card>
        </aside>
      </div>
    </div>
  );
}
