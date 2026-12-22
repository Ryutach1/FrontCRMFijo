import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { AppRouter } from '../app/router';
import { SessionProvider, ThemeProvider } from '../app/providers';
import { api } from '../api';
import { resetMockProjects } from '../api/mockClient';

function renderApp(initialEntry = '/login') {
  return render(
    <ThemeProvider>
      <SessionProvider>
        <MemoryRouter initialEntries={[initialEntry]}>
          <AppRouter />
        </MemoryRouter>
      </SessionProvider>
    </ThemeProvider>,
  );
}

describe('Portal SGA demo', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/');
    resetMockProjects();
  });
  afterEach(() => cleanup());

  it('enters the demo and displays the example project portfolio', async () => {
    renderApp();
    fireEvent.click(screen.getAllByRole('button', { name: /entrar a la demostración/i })[0]);
    expect(await screen.findAllByText('Fibra Norte · ampliación de acceso')).not.toHaveLength(0);
    expect(screen.getAllByText('Red Andina Telecom · Corporativo')).not.toHaveLength(0);
  }, 10000);

  it('smoke-tests login, project list, and project detail', async () => {
    renderApp();

    fireEvent.click(screen.getAllByRole('button', { name: /entrar a la demostración/i })[0]);
    expect(await screen.findByRole('heading', { name: 'Cartera de proyectos' })).toBeTruthy();

    const projectLink = await screen.findByRole('link', { name: 'Viabilidad por PM Pilar' });
    fireEvent.click(projectLink);
    expect(await screen.findByText('Resumen del proyecto')).toBeTruthy();
    expect(screen.getByText('Fibra Norte · ampliación de acceso')).toBeTruthy();
  }, 15000);

  it('creates a project from the new-project page and opens its detail', async () => {
    renderApp();
    fireEvent.click(screen.getAllByRole('button', { name: /entrar a la demostración/i })[0]);
    expect(await screen.findByRole('heading', { name: 'Cartera de proyectos' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Nuevo proyecto' }));
    expect(await screen.findByText('Datos de la oportunidad')).toBeTruthy();

    fireEvent.change(screen.getByLabelText('Nombre del proyecto'), { target: { value: 'Proyecto smoke test' } });
    fireEvent.change(screen.getByLabelText('Cliente'), { target: { value: 'Cliente smoke test' } });
    fireEvent.click(screen.getByRole('button', { name: 'Crear proyecto en la demo' }));

    expect(await screen.findByText('Proyecto smoke test')).toBeTruthy();
    expect(screen.getByText(/Cliente smoke test/)).toBeTruthy();
    expect(screen.getByText('Equipo Comercial')).toBeTruthy();
  }, 15000);

  it('adds a project to the in-memory repository', async () => {
    const project = await api.createProject({
      name: 'Oportunidad test',
      customer: 'Cliente test',
      channel: 'Empresas',
      owner: 'Equipo Comercial',
      amount: 1000000,
      description: '',
    });
    expect(project.stageId).toBe('creation');
    await waitFor(async () => expect((await api.getProject(project.id))?.name).toBe('Oportunidad test'));
    expect((await api.listProjects()).some((item) => item.id === project.id)).toBe(true);
  });
});
