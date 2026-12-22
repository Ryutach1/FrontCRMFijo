import { type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button, Card, CardHeader, Field, Input, Text, Title1 } from '@fluentui/react-components';
import { ArrowRightRegular, CheckmarkCircleRegular, DarkThemeRegular, LockClosedRegular, WeatherSunnyRegular } from '@fluentui/react-icons';
import { useAppTheme, useSession } from '../app/providers';

export function LoginPage() {
  const { signedIn, signIn } = useSession();
  const { dark, toggle } = useAppTheme();
  const navigate = useNavigate();
  if (signedIn) return <Navigate to="/projects" replace />;

  function enterDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signIn();
    navigate('/projects');
  }

  return (
    <div className="login-page">
      <header className="login-header">
        <Link className="brand" to="/login"><span className="brand-mark">C</span><span>Claro <b>SGA</b></span></Link>
        <div className="login-header-actions"><Text className="muted-copy">Seguimiento comercial de proyectos</Text><Button appearance="subtle" icon={dark ? <WeatherSunnyRegular /> : <DarkThemeRegular />} aria-label="Cambiar tema" onClick={toggle} /></div>
      </header>
      <main className="login-main">
        <section className="login-intro">
          <Text className="eyebrow"><span className="eyebrow-dot" /> CLARO VTR S.A · PORTAL DE SEGUIMIENTO</Text>
          <Title1>Bienvenido a Portal SGA</Title1>
          <Text className="login-lead">Consulta el avance comercial, las tareas pendientes y la habilitación de tus proyectos en un solo lugar.</Text>
          <div className="login-hero-actions">
            <Button appearance="primary" icon={<ArrowRightRegular />} onClick={() => { signIn(); navigate('/projects'); }}>Entrar a la demostración</Button>
            <Button appearance="transparent" className="login-hero-secondary" onClick={() => document.querySelector('.login-card')?.scrollIntoView({ behavior: 'smooth' })}>Ver acceso demo</Button>
          </div>
          <Card className="login-promise">
            <CardHeader image={<span className="promise-icon"><CheckmarkCircleRegular /></span>} header={<Text weight="semibold">Flujo visible de principio a fin</Text>} description="Nueve etapas, responsables y próximos pasos con datos locales de demostración." />
          </Card>
          <div className="login-benefits">
            <span><CheckmarkCircleRegular /> Seguimiento por etapa y responsable</span>
            <span><CheckmarkCircleRegular /> Acciones comerciales simuladas</span>
            <span><LockClosedRegular /> Sin conexión a sistemas productivos</span>
          </div>
        </section>
        <Card className="login-card">
          <CardHeader header={<Text className="eyebrow">ACCESO DE DEMOSTRACIÓN</Text>} description={<Title1>Iniciar sesión</Title1>} />
          <Text className="muted-copy">Este acceso es simulado; no verifica una identidad real.</Text>
          <form onSubmit={enterDemo} className="login-form">
            <Field label="Correo de trabajo" validationMessage="Dato opcional de demostración; no se valida contra una cuenta." validationState="warning">
              <Input type="email" autoComplete="email" placeholder="nombre@empresa.cl" />
            </Field>
            <Field label="Contraseña" hint="Campo visual de demostración; no se valida ni se envía.">
              <Input type="password" autoComplete="current-password" placeholder="••••••••••" />
            </Field>
            <Button type="submit" appearance="primary" icon={<ArrowRightRegular />} iconPosition="after" className="full-button">Entrar a la demostración</Button>
          </form>
          <Text className="session-note">La sesión demo vive solo en memoria y termina al cerrar sesión o recargar.</Text>
        </Card>
      </main>
      <footer className="login-footer"><span>Portal SGA · Prototipo frontend</span><span>Acceso demostrativo, sin autenticación real</span></footer>
    </div>
  );
}
