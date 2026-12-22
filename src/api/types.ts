import type { CreateProjectInput, DemoUser, Project, ProjectComment, ProjectFile } from '../types/project';

export interface ApiClient {
  listProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | null>;
  createProject(input: CreateProjectInput): Promise<Project>;
  updateProject(id: string, changes: Partial<Project>): Promise<Project>;
  addComment(id: string, message: string, author: string): Promise<ProjectComment>;
  addFile(id: string, file: Pick<ProjectFile, 'name' | 'size'>): Promise<ProjectFile>;
  getCurrentUser(): Promise<DemoUser>;
}
