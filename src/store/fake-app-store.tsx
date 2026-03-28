import {
  createContext,
  type PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from 'react'
import type { Material, MaterialSearchResult } from '../features/materials/types'
import type { Project } from '../features/projects/types'
import type { Style } from '../features/styles/types'
import type { Template } from '../features/templates/types'
import type { ProjectDocument } from '../features/workspace/types'
import { DEFAULT_LOCALE, messagesByLocale, type Locale } from '../i18n/messages'

type CreateProjectInput = {
  name: string
  description?: string
  templateId?: string | null
  styleId?: string | null
  materialIds?: string[]
}

type CreateTemplateInput = {
  title: string
  description: string
  body: string
}

type CreateStyleInput = {
  title: string
  description: string
  guidance: string
  exampleText: string
}

type ImportMaterialInput = {
  title: string
  content: string
  tags?: string[]
}

type UpdateTemplateInput = {
  id: string
  title: string
  description: string
  body: string
}

type UpdateStyleInput = {
  id: string
  title: string
  description: string
  guidance: string
  exampleText: string
}

type FakeAppStoreValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  projects: Project[]
  templates: Template[]
  styles: Style[]
  materials: Material[]
  documents: Record<string, ProjectDocument>
  createProject: (input: CreateProjectInput) => string
  createTemplate: (input: CreateTemplateInput) => string
  updateTemplate: (input: UpdateTemplateInput) => void
  deleteTemplate: (id: string) => void
  createStyle: (input: CreateStyleInput) => string
  updateStyle: (input: UpdateStyleInput) => void
  deleteStyle: (id: string) => void
  importMaterial: (input: ImportMaterialInput) => string
  updateDocument: (projectId: string, bodyHtml: string) => void
  getProject: (projectId: string) => Project | undefined
  getProjectMaterials: (projectId: string) => Material[]
  getProjectDocument: (projectId: string) => ProjectDocument
  searchMaterials: (keyword: string) => MaterialSearchResult[]
}

const zh = messagesByLocale['zh-CN']

const initialTemplates: Template[] = [
  {
    id: 'template-seed',
    title: zh.pages.templates.sampleTitle,
    description: zh.pages.templates.sampleDescription,
    body: '<p>标题</p><p>正文</p>',
  },
]

const initialStyles: Style[] = [
  {
    id: 'style-seed',
    title: zh.pages.styles.sampleTitle,
    description: zh.pages.styles.sampleDescription,
    guidance: zh.pages.styles.sampleGuidance,
    exampleText: zh.pages.styles.sampleExample,
  },
]

const initialMaterials: Material[] = [
  {
    id: 'material-1',
    title: 'launch-plan.pdf',
    extractionStatus: 'processing',
    content: zh.pages.materials.sampleSearchSnippet,
    tags: ['产品', '发布计划'],
  },
  {
    id: 'material-2',
    title: 'brief.docx',
    extractionStatus: 'succeeded',
    content: '产品信息说明与传播节奏',
    tags: ['产品', 'brief'],
  },
]

const initialProjects: Project[] = [
  {
    id: 'project-1',
    name: zh.pages.projects.sampleName,
    description: zh.pages.projects.sampleDescription,
    templateId: 'template-seed',
    styleId: 'style-seed',
    materialIds: ['material-1', 'material-2'],
  },
]

const initialDocuments: Record<string, ProjectDocument> = {
  'project-1': {
    projectId: 'project-1',
    bodyHtml: zh.pages.workspace.sampleEditorHtml,
  },
}

const FakeAppStoreContext = createContext<FakeAppStoreValue | null>(null)

function createId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

export function FakeAppStoreProvider({ children }: PropsWithChildren) {
  const [templates, setTemplates] = useState<Template[]>(initialTemplates)
  const [styles, setStyles] = useState<Style[]>(initialStyles)
  const [materials, setMaterials] = useState<Material[]>(initialMaterials)
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [documents, setDocuments] = useState<Record<string, ProjectDocument>>(initialDocuments)
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)

  const value = useMemo<FakeAppStoreValue>(() => {
    const createTemplate = (input: CreateTemplateInput) => {
      const id = createId('template')
      setTemplates((current) => [
        ...current,
        {
          id,
          title: input.title,
          description: input.description ?? null,
          body: input.body,
        },
      ])
      return id
    }

    const updateTemplate = (input: UpdateTemplateInput) => {
      setTemplates((current) =>
        current.map((template) =>
          template.id === input.id
            ? { ...template, title: input.title, description: input.description || null, body: input.body }
            : template
        )
      )
    }

    const deleteTemplate = (id: string) => {
      setTemplates((current) => current.filter((template) => template.id !== id))
    }

    const createStyle = (input: CreateStyleInput) => {
      const id = createId('style')
      setStyles((current) => [
        ...current,
        {
          id,
          title: input.title,
          description: input.description,
          guidance: input.guidance,
          exampleText: input.exampleText,
        },
      ])
      return id
    }

    const updateStyle = (input: UpdateStyleInput) => {
      setStyles((current) =>
        current.map((style) =>
          style.id === input.id
            ? { ...style, title: input.title, description: input.description, guidance: input.guidance, exampleText: input.exampleText }
            : style
        )
      )
    }

    const deleteStyle = (id: string) => {
      setStyles((current) => current.filter((style) => style.id !== id))
    }

    const importMaterial = (input: ImportMaterialInput) => {
      const id = createId('material')
      setMaterials((current) => [
        ...current,
        {
          id,
          title: input.title,
          extractionStatus: 'succeeded',
          content: input.content,
          tags: input.tags ?? [],
        },
      ])
      setProjects((current) =>
        current.map((project) => ({
          ...project,
          materialIds: [...(project.materialIds ?? []), id],
        })),
      )
      return id
    }

    const createProject = (input: CreateProjectInput) => {
      const id = createId('project')
      setProjects((current) => [
        ...current,
        {
          id,
          name: input.name,
          description: input.description,
          templateId: input.templateId ?? null,
          styleId: input.styleId ?? null,
          materialIds: input.materialIds ?? materials.map((material) => material.id),
        },
      ])
      setDocuments((current) => ({
        ...current,
        [id]: {
          projectId: id,
          bodyHtml: input.templateId
            ? templates.find((template) => template.id === input.templateId)?.body ?? ''
            : '',
        },
      }))
      return id
    }

    const updateDocument = (projectId: string, bodyHtml: string) => {
      setDocuments((current) => ({
        ...current,
        [projectId]: {
          projectId,
          bodyHtml,
        },
      }))
    }

    const getProject = (projectId: string) => projects.find((project) => project.id === projectId)

    const getProjectMaterials = (projectId: string) => {
      const project = getProject(projectId)
      const materialIds = new Set(project?.materialIds ?? [])
      return materials.filter((material) => materialIds.has(material.id))
    }

    const getProjectDocument = (projectId: string) =>
      documents[projectId] ?? {
        projectId,
        bodyHtml: '',
      }

    const searchMaterials = (keyword: string) => {
      const normalizedKeyword = keyword.trim().toLowerCase()
      if (!normalizedKeyword) {
        return materials
          .filter((material) => material.content)
          .map((material) => ({
            id: material.id,
            title: material.title,
            snippet: material.content ?? '',
          }))
      }

      return materials
        .filter((material) => material.content?.toLowerCase().includes(normalizedKeyword))
        .map((material) => ({
          id: material.id,
          title: material.title,
          snippet: material.content ?? '',
        }))
    }

    return {
      locale,
      setLocale,
      projects,
      templates,
      styles,
      materials,
      documents,
      createProject,
      createTemplate,
      updateTemplate,
      deleteTemplate,
      createStyle,
      updateStyle,
      deleteStyle,
      importMaterial,
      updateDocument,
      getProject,
      getProjectMaterials,
      getProjectDocument,
      searchMaterials,
    }
  }, [documents, locale, materials, projects, styles, templates])

  return <FakeAppStoreContext.Provider value={value}>{children}</FakeAppStoreContext.Provider>
}

export function useFakeAppStore() {
  const context = useContext(FakeAppStoreContext)
  if (!context) {
    throw new Error('useFakeAppStore must be used within FakeAppStoreProvider')
  }
  return context
}
