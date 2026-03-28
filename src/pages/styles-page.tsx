import { useState } from 'react'
import { StyleList } from '../components/styles/style-list'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { Plus, Sparkles, X } from 'lucide-react'

export function StylesPage() {
  const messages = useMessages()
  const { createStyle, updateStyle, deleteStyle, styles } = useFakeAppStore()
  const [isCreating, setIsCreating] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [guidance, setGuidance] = useState(messages.pages.styles.sampleGuidance)

  const handleCreate = () => {
    if (!title.trim()) return

    createStyle({
      title: title.trim(),
      description: description.trim(),
      guidance: guidance.trim(),
      exampleText: '',
    })

    setTitle('')
    setDescription('')
    setIsCreating(false)
  }

  const handleUpdate = (input: { id: string; title: string; description: string; guidance: string; exampleText: string }) => {
    updateStyle(input)
  }

  const handleDelete = (id: string) => {
    deleteStyle(id)
  }

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              {messages.pages.styles.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold text-foreground">
              {messages.pages.styles.title}
            </h1>
          </div>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            {messages.common.newStyle}
          </button>
        </div>
      </div>
      
      {/* Create Form (Inline) */}
      {isCreating && (
        <div className="mb-6 bg-card border border-border rounded-xl p-5 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">{messages.common.newStyle}</h3>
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
                <label className="text-sm font-medium text-foreground">{messages.common.styleName}</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="例如：专业学术"
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.shortDescription}</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="描述这个风格的特点..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">{messages.common.styleGuidance}</label>
              <textarea
                value={guidance}
                onChange={(e) => setGuidance(e.target.value)}
                placeholder="描述 AI 应该遵循的写作风格..."
                rows={4}
                className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-lg transition-colors"
              >
                {messages.common.cancel}
              </button>
              <button
                onClick={handleCreate}
                disabled={!title.trim()}
                className="px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {messages.common.create}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Styles List */}
      <StyleList styles={styles} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  )
}
