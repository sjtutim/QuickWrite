import type { Project } from '../../features/projects/types'
import { useMessages } from '../../i18n/use-locale'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, FileText, Sparkles } from 'lucide-react'

type ProjectListProps = {
  projects: (Project & { templateTitle: string | null; styleTitle: string | null })[]
}

export function ProjectList({ projects }: ProjectListProps) {
  const messages = useMessages()

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project, index) => (
        <article 
          key={project.id} 
          className="group relative bg-card border border-border rounded-xl p-5 hover:shadow-medium hover:border-foreground/10 transition-all duration-200 animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground truncate group-hover:text-accent transition-colors">
                {project.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {messages.common.projectId}: {project.id.slice(-6)}
              </p>
            </div>
            <Link
              to={`/workspace/${project.id}`}
              className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-muted rounded-lg text-muted-foreground hover:bg-foreground hover:text-background transition-all"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          {/* Meta Tags */}
          <div className="flex flex-wrap gap-2">
            {project.templateTitle ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-muted rounded-md text-xs text-muted-foreground">
                <FileText className="w-3 h-3" />
                {project.templateTitle}
              </span>
            ) : null}
            {project.styleTitle ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-accent/10 text-accent rounded-md text-xs">
                <Sparkles className="w-3 h-3" />
                {project.styleTitle}
              </span>
            ) : null}
          </div>
          
          {/* Progress Indicator (if applicable) */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {messages.common.lastEdited} 2 小时前
              </span>
              <span>1,247 {messages.common.words}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
