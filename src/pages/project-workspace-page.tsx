import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { RichTextEditor } from '../components/editor/rich-text-editor'
import { MaterialPanel } from '../components/workspace/material-panel'
import { StylePanel } from '../components/workspace/style-panel'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'

type ProjectWorkspacePageProps = {
  projectId?: string
}

export function ProjectWorkspacePage({ projectId: projectIdProp }: ProjectWorkspacePageProps) {
  const messages = useMessages()
  const params = useParams()
  const projectId = projectIdProp ?? params.projectId ?? 'project-1'
  const {
    getProject,
    getProjectDocument,
    getProjectMaterials,
    searchMaterials,
    styles,
    updateDocument,
  } = useFakeAppStore()
  const [query, setQuery] = useState('')
  const project = getProject(projectId)
  const document = getProjectDocument(projectId)
  const materials = getProjectMaterials(projectId)
  const style = styles.find((item) => item.id === project?.styleId)
  const searchResults = query ? searchMaterials(query) : materials
    .filter((material) => material.content)
    .map((material) => ({
      id: material.id,
      title: material.title,
      snippet: material.content ?? '',
    }))

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="grid gap-4">
        <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.pages.workspace.eyebrow}</p>
          <h2 className="text-2xl font-semibold text-stone-900">
            {project?.name ?? `${messages.pages.workspace.title} ${projectId}`}
          </h2>
        </header>
        <RichTextEditor
          initialHtml={document.bodyHtml || messages.pages.workspace.sampleEditorHtml}
          onChange={(html) => updateDocument(projectId, html)}
        />
      </div>
      <aside className="grid gap-4">
        <StylePanel
          title={style?.title ?? messages.pages.workspace.sampleStyleTitle}
          guidance={style?.guidance ?? messages.pages.workspace.sampleStyleGuidance}
        />
        <MaterialPanel
          materials={materials}
          searchResults={searchResults}
          query={query}
          onQueryChange={setQuery}
        />
      </aside>
    </section>
  )
}
