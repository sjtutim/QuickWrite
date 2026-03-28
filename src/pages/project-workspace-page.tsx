import { RichTextEditor } from '../components/editor/rich-text-editor'
import { MaterialPanel } from '../components/workspace/material-panel'
import { StylePanel } from '../components/workspace/style-panel'

type ProjectWorkspacePageProps = {
  projectId: string
}

export function ProjectWorkspacePage({ projectId }: ProjectWorkspacePageProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="grid gap-4">
        <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Workspace</p>
          <h2 className="text-2xl font-semibold text-stone-900">Project {projectId}</h2>
        </header>
        <RichTextEditor initialHtml="<p>Intro</p>" onChange={() => {}} />
      </div>
      <aside className="grid gap-4">
        <StylePanel title="Formal Business" guidance="Use formal and concise language." />
        <MaterialPanel
          materials={[
            { id: 'm1', title: 'launch-plan.pdf', extractionStatus: 'succeeded' },
            { id: 'm2', title: 'brief.docx', extractionStatus: 'processing' },
          ]}
          searchResults={[
            { id: 'm1', title: 'launch-plan.pdf', snippet: 'Shanghai event planning notes' },
          ]}
        />
      </aside>
    </section>
  )
}
