import { useState } from 'react'
import { TemplateList } from '../components/templates/template-list'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { Plus, FileText, X } from 'lucide-react'

export function TemplatesPage() {
  const messages = useMessages()
  const { createTemplate, templates } = useFakeAppStore()
  const [isCreating, setIsCreating] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [body, setBody] = useState('<p>标题</p><p>正文</p>')

  const handleCreate = () => {
    if (!title.trim()) return
    
    createTemplate({
      title: title.trim(),
      description: description.trim(),
      body: body.trim(),
    })
    
    setTitle('')
    setDescription('')
    setBody('<p>标题</p><p>正文</p>')
    setIsCreating(false)
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              {messages.pages.templates.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold text-foreground">
              {messages.pages.templates.title}
            </h1>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            新建模板
          </button>
        </div>
      </div>
      
      {/* Create Form (Inline) */}
      {isCreating && (
        <div className="mb-6 bg-card border border-border rounded-xl p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">新建文档模板</h3>
            <button 
              onClick={() => setIsCreating(false)}
              className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">模板名称</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：周报模板"
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">简短描述</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="描述这个模板的用途..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">模板内容</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="输入模板内容..."
                rows={6}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none font-mono"
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCreate}
                disabled={!title.trim()}
                className="px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                创建模板
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Templates List */}
      <TemplateList templates={templates} />
    </div>
  )
}
