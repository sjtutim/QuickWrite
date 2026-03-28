import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { RichTextEditor } from '../components/editor/rich-text-editor'
import { MaterialPanel } from '../components/workspace/material-panel'
import { StylePanel } from '../components/workspace/style-panel'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { ChevronRight, MoreHorizontal, Share, Download } from 'lucide-react'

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
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  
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
    <div className="flex h-full">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Editor Header */}
        <div className="h-14 border-b border-border flex items-center justify-between px-6 bg-card/50">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">项目</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-foreground truncate max-w-[200px]">
              {project?.name}
            </span>
          </div>
          
          <div className="flex items-center gap-1">
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
              <Share className="w-4 h-4" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Editor Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-3xl mx-auto py-8 px-8">
            {/* Document Title */}
            <div className="mb-6">
              <input
                type="text"
                defaultValue={project?.name}
                className="w-full text-3xl font-semibold bg-transparent border-none outline-none placeholder:text-muted-foreground/50"
                placeholder="无标题文档"
              />
              <div className="flex items-center gap-3 mt-3">
                {style && (
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-accent/10 text-accent rounded-md text-xs font-medium">
                    {style.title}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  最后编辑于 {new Date().toLocaleDateString('zh-CN')}
                </span>
              </div>
            </div>
            
            {/* Editor */}
            <RichTextEditor
              initialHtml={document.bodyHtml || messages.pages.workspace.sampleEditorHtml}
              onChange={(html) => updateDocument(projectId, html)}
            />
          </div>
        </div>
        
        {/* Editor Footer */}
        <div className="h-8 border-t border-border flex items-center justify-between px-4 text-xs text-muted-foreground bg-card/50">
          <div className="flex items-center gap-4">
            <span>1,247 字</span>
            <span>12 分钟阅读</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              已同步
            </span>
          </div>
        </div>
      </div>
      
      {/* Right Sidebar - AI & Materials */}
      {rightPanelOpen && (
        <aside className="w-80 border-l border-border bg-card flex flex-col animate-slide-in-right">
          {/* Panel Header */}
          <div className="h-14 border-b border-border flex items-center justify-between px-4">
            <span className="font-medium text-sm">AI 助手</span>
            <button 
              onClick={() => setRightPanelOpen(false)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              隐藏
            </button>
          </div>
          
          {/* Panels */}
          <div className="flex-1 overflow-auto">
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
          </div>
        </aside>
      )}
      
      {/* Toggle Panel Button (when closed) */}
      {!rightPanelOpen && (
        <button
          onClick={() => setRightPanelOpen(true)}
          className="absolute right-4 top-20 p-2 bg-card border border-border rounded-lg shadow-soft text-muted-foreground hover:text-foreground transition-colors animate-fade-in"
        >
          <span className="text-xs font-medium">打开 AI 助手</span>
        </button>
      )}
    </div>
  )
}
