import { ProjectFormDialog } from '../components/projects/project-form-dialog'
import { ProjectList } from '../components/projects/project-list'
import type { Project } from '../features/projects/types'

const sampleProjects: Project[] = [
  {
    id: 'project-1',
    name: 'Campaign Draft',
    description: 'Q2 launch materials',
    templateTitle: 'Press Release',
    styleTitle: 'Formal Business',
  },
]

export function ProjectsPage() {
  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Projects</p>
        <h2 className="text-2xl font-semibold text-stone-900">Organize writing by delivery goal</h2>
      </header>
      <ProjectFormDialog />
      <ProjectList projects={sampleProjects} />
    </section>
  )
}
