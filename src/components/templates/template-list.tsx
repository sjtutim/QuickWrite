import { useState, useRef, useEffect } from 'react'
import type { Template } from '../../features/templates/types'
import { useMessages } from '../../i18n/use-locale'
import { FileText, MoreHorizontal, Copy, Pencil, Trash2, X, Check } from 'lucide-react'

type TemplateListProps = {
  templates: Template[]
  onUpdate: (input: { id: string; title: string; description: string; body: string }) => void
  onDelete: (id: string) => void
}

export function TemplateList({ templates, onUpdate, onDelete }: TemplateListProps) {
  const messages = useMessages()
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ title: '', description: '', body: '' })
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpenId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleEditClick = (template: Template) => {
    setMenuOpenId(null)
    setEditingId(template.id)
    setEditForm({
      title: template.title,
      description: template.description ?? '',
      body: template.body,
    })
  }

  const handleSaveEdit = () => {
    if (!editingId || !editForm.title.trim()) return
    onUpdate({
      id: editingId,
      title: editForm.title.trim(),
      description: editForm.description.trim(),
      body: editForm.body.trim(),
    })
    setEditingId(null)
  }

  const handleCancelEdit = () => {
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    setMenuOpenId(null)
    onDelete(id)
  }

  if (templates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          {messages.pages.templates.empty}
        </h3>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2" ref={menuRef}>
      {templates.map((template, index) => (
        <article
          key={template.id}
          className={`group bg-card border border-border rounded-xl p-5 hover:shadow-medium hover:border-foreground/10 transition-all duration-200 animate-fade-in ${editingId === template.id ? 'col-span-full' : ''}`}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {editingId === template.id ? (
            /* Edit Form */
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.templateName}</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.shortDescription}</label>
                <input
                  type="text"
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="描述这个模板的用途..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.templateContent}</label>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => setEditForm({ ...editForm, body: e.currentTarget.innerHTML })}
                  dangerouslySetInnerHTML={{ __html: editForm.body }}
                  className="w-full min-h-[400px] px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all overflow-auto prose prose-sm max-w-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCancelEdit}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-md transition-colors"
                >
                  <X className="w-3 h-3" />
                  {messages.common.cancel}
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={!editForm.title.trim()}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-background bg-foreground hover:bg-foreground/90 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Check className="w-3 h-3" />
                  {messages.common.save}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="relative">
                  <button
                    onClick={() => setMenuOpenId(menuOpenId === template.id ? null : template.id)}
                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  {menuOpenId === template.id && (
                    <div className="absolute right-0 top-full mt-1 w-32 bg-card border border-border rounded-lg shadow-medium overflow-hidden z-10 animate-fade-in">
                      <button
                        onClick={() => handleEditClick(template)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        {messages.common.edit}
                      </button>
                      <button
                        onClick={() => handleDelete(template.id)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {messages.common.delete}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-semibold text-foreground mb-1">{template.title}</h3>
              {template.description && (
                <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
              )}

              {/* Body Preview */}
              <div className="bg-muted/50 rounded-lg p-3 mb-4">
                <div
                  className="text-xs text-muted-foreground line-clamp-3 leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: template.body }}
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {messages.common.templateId}: {template.id.slice(-6)}
                </span>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/15 rounded-md transition-colors">
                  <Copy className="w-3 h-3" />
                  {messages.common.use}
                </button>
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  )
}
