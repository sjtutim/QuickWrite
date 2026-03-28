import { useState } from 'react'
import { ProjectList } from '../components/projects/project-list'
import { ProjectWizard } from '../components/projects/project-wizard'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { Plus, FolderOpen } from 'lucide-react'

export function ProjectsPage() {
  const messages = useMessages()
  const { createProject, importMaterial, projects, styles, templates } = useFakeAppStore()
  const [isWizardOpen, setIsWizardOpen] = useState(false)
  
  const items = projects.map((project) => ({
    ...project,
    templateTitle: templates.find((template) => template.id === project.templateId)?.title ?? null,
    styleTitle: styles.find((style) => style.id === project.styleId)?.title ?? null,
  }))

  const handleCreateProject = (input: {
    name: string
    description?: string
    templateId: string | null
    styleId: string | null
    materialIds: string[]
    keywords: string
  }) => {
    // Create the project with wizard data
    const projectId = createProject({
      name: input.name,
      description: input.description,
      templateId: input.templateId,
      styleId: input.styleId,
      materialIds: input.materialIds,
    })

    // TODO: Use keywords and materialIds to generate initial content
    // This would be integrated with AI generation in the future
    console.log('Creating project with:', {
      projectId,
      keywords: input.keywords,
      materials: input.materialIds,
    })
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              {messages.pages.projects.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold text-foreground">
              {messages.pages.projects.title}
            </h1>
          </div>
          <button 
            onClick={() => setIsWizardOpen(true)}
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            新建项目
          </button>
        </div>
      </div>
      
      {/* Projects Grid */}
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
            <FolderOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-1">
            还没有项目
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            创建一个新项目开始写作，AI 将帮助你快速生成初稿
          </p>
          <button 
            onClick={() => setIsWizardOpen(true)}
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            开始创作
          </button>
        </div>
      ) : (
        <ProjectList projects={items} />
      )}
      
      {/* Project Wizard */}
      <ProjectWizard 
        onCreate={handleCreateProject}
        open={isWizardOpen}
        onOpenChange={setIsWizardOpen}
      />
    </div>
  )
}
