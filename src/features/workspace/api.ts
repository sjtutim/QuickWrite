import type { ProjectDocument } from './types'

export async function loadWorkspaceDocument(projectId: string): Promise<ProjectDocument> {
  return { projectId, bodyHtml: '' }
}

export async function saveWorkspaceDocument(projectId: string, bodyHtml: string): Promise<ProjectDocument> {
  return { projectId, bodyHtml }
}
