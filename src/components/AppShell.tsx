import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Avatar, Button, Divider, Tab, TabList, Text, Toolbar, Tooltip } from '@fluentui/react-components';
import { AddRegular, ArrowExitRegular, DarkThemeRegular, GridRegular, HomeRegular, WeatherSunnyRegular } from '@fluentui/react-icons';
import { useAppTheme, useSession } from '../app/providers';
import type { PropsWithChildren } from 'react';

export function AppShell({ children }: PropsWithChildren) {
  const { signOut } = useSession();
  const { dark, toggle } = useAppTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isNewProject = location.pathname === '/projects/new';
  const isDetail = location.pathname.startsWith('/projects/') && !isNewProject;

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/projects" aria-label="Portal SGA, ir a proyectos">
          <span className="brand-mark">C</span>
          <span>Claro <b>SGA</b></span>
        </Link>
        <Toolbar aria-label="Acciones de cuenta" className="topbar-tools">
          <Text className="environment-label">Claro VTR S.A · Entorno de demostración</Text>
          <Tooltip content={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'} relationship="label">
            <Button appearance="subtle" icon={dark ? <WeatherSunnyRegular /> : <DarkThemeRegular />} aria-label="Cambiar tema" onClick={toggle} />
          </Tooltip>
          <Avatar name="Camila Rojas" initials="CR" color="brand" size={32} />
          <Button appearance="subtle" icon={<ArrowExitRegular />} onClick={() => { signOut(); navigate('/login'); }}>Cerrar sesión demo</Button>
        </Toolbar>
      </header>
      <nav className="main-nav" aria-label="Navegación principal">
        <TabList selectedValue={isNewProject ? 'new' : 'projects'} onTabSelect={(_, data) => data.value === 'new' ? navigate('/projects/new') : navigate('/projects')}>
          <Tab value="projects" icon={<GridRegular />}>Proyectos</Tab>
          <Tab value="new" icon={<AddRegular />}>Nuevo proyecto</Tab>
        </TabList>
        <Text className="nav-caption">SEGUIMIENTO COMERCIAL</Text>
      </nav>
      <div className="workspace">
        <aside className="sidebar">
          <Text className="sidebar-label">ESPACIO DE TRABAJO</Text>
          <Button appearance="subtle" className={`side-link${!isDetail && !isNewProject ? ' active' : ''}`} icon={<HomeRegular />} onClick={() => navigate('/projects')}>Todos los proyectos</Button>
          <Button appearance="subtle" className={`side-link${isDetail ? ' active' : ''}`} icon={<GridRegular />} onClick={() => navigate('/projects')}>Seguimiento SGA</Button>
          <Divider />
          <Text className="sidebar-note">Datos locales de demostración. Los cambios se mantienen solo durante esta sesión.</Text>
        </aside>
        <main className="page-main">{children}</main>
      </div>
      <footer className="app-footer"><span>Portal SGA · Prototipo frontend</span><span>Acceso demostrativo, sin conexión a CRM / SGA</span></footer>
    </div>
  );
}
