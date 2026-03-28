import type { Project } from '../../features/projects/types'
import { useMessages } from '../../i18n/use-locale'
import { Link } from 'react-router-dom'

type ProjectListProps = {
  projects: Project[]
}

export function ProjectList({ projects }: ProjectListProps) {
  const messages = useMessages()

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-sm text-stone-500">
        {messages.pages.projects.empty}
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {projects.map((project) => (
        <article key={project.id} className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold text-stone-900">{project.name}</h3>
            <Link
              to={`/workspace/${project.id}`}
              className="rounded-full bg-stone-900 px-3 py-1 text-xs font-medium text-white"
            >
              进入工作区
            </Link>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-stone-600">
            {project.templateTitle ? (
              <span className="rounded-full bg-white px-3 py-1">{project.templateTitle}</span>
            ) : null}
            {project.styleTitle ? (
              <span className="rounded-full bg-white px-3 py-1">{project.styleTitle}</span>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  )
}
