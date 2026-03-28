import { ProjectFormDialog } from '../components/projects/project-form-dialog'
import { ProjectList } from '../components/projects/project-list'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'

export function ProjectsPage() {
  const messages = useMessages()
  const { createProject, projects, styles, templates } = useFakeAppStore()
  const items = projects.map((project) => ({
    ...project,
    templateTitle: templates.find((template) => template.id === project.templateId)?.title ?? null,
    styleTitle: styles.find((style) => style.id === project.styleId)?.title ?? null,
  }))

  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.pages.projects.eyebrow}</p>
        <h2 className="text-2xl font-semibold text-stone-900">{messages.pages.projects.title}</h2>
      </header>
      <ProjectFormDialog templates={templates} styles={styles} onCreate={createProject} />
      <ProjectList projects={items} />
    </section>
  )
}
