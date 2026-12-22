import { demoProjects, demoUser, makeChecklist } from '../mocks/data';
import type { ApiClient } from './types';
import type { CreateProjectInput, Project, ProjectComment, ProjectFile } from '../types/project';

let projects = structuredClone(demoProjects);

const clone = <T>(value: T): T => structuredClone(value);
const stamp = (): string => new Date().toISOString();

function findProject(id: string): Project {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error('No encontramos este proyecto en la sesión de demostración.');
  return project;
}

export const mockClient: ApiClient = {
  async listProjects() {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 180));
    return clone(projects);
  },
  async getProject(id) {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 120));
    const project = projects.find((item) => item.id === id);
    return project ? clone(project) : null;
  },
  async createProject(input: CreateProjectInput) {
    const project: Project = {
      id: `SGA-2026-${String(150 + projects.length).padStart(4, '0')}`,
      name: input.name.trim(),
      customer: input.customer.trim(),
      channel: input.channel,
      stageId: 'creation',
      stageStatus: 'in-progress',
      progress: 8,
      owner: input.owner.trim(),
      updatedAt: new Date().toISOString().slice(0, 10),
      amount: input.amount,
      crmOpportunityId: 'Pendiente de vinculación',
      checklist: makeChecklist(0),
      comments: input.description.trim() ? [{ id: crypto.randomUUID(), author: input.owner, message: input.description.trim(), createdAt: stamp() }] : [],
      files: [],
      viabilityRoute: null,
      prefactibilityDeadline: null,
      clientDecision: 'pendiente',
      contractType: null,
      proposalSentAt: null,
      legalReview: 'no-aplica',
      regions: [],
    };
    projects = [project, ...projects];
    return clone(project);
  },
  async updateProject(id, changes) {
    const existing = findProject(id);
    const updated = { ...existing, ...changes, updatedAt: new Date().toISOString().slice(0, 10) };
    projects = projects.map((project) => project.id === id ? updated : project);
    return clone(updated);
  },
  async addComment(id, message, author) {
    const comment: ProjectComment = { id: crypto.randomUUID(), author, message, createdAt: stamp() };
    const project = findProject(id);
    const updated = { ...project, comments: [comment, ...project.comments], updatedAt: new Date().toISOString().slice(0, 10) };
    projects = projects.map((item) => item.id === id ? updated : item);
    return clone(comment);
  },
  async addFile(id, input) {
    const file: ProjectFile = { ...input, id: crypto.randomUUID(), createdAt: stamp() };
    const project = findProject(id);
    const updated = { ...project, files: [file, ...project.files], updatedAt: new Date().toISOString().slice(0, 10) };
    projects = projects.map((item) => item.id === id ? updated : item);
    return clone(file);
  },
  async getCurrentUser() {
    return clone(demoUser);
  },
};

export function resetMockProjects(): void {
  projects = structuredClone(demoProjects);
}
