import { useState, useRef, useEffect } from 'react'
import type { Style } from '../../features/styles/types'
import { useMessages } from '../../i18n/use-locale'
import { Sparkles, MoreHorizontal, Check, Pencil, Trash2, X } from 'lucide-react'

type StyleListProps = {
  styles: Style[]
  onUpdate: (input: { id: string; title: string; description: string; guidance: string; exampleText: string }) => void
  onDelete: (id: string) => void
}

export function StyleList({ styles, onUpdate, onDelete }: StyleListProps) {
  const messages = useMessages()
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ title: '', description: '', guidance: '', exampleText: '' })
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

  const handleEditClick = (style: Style) => {
    setMenuOpenId(null)
    setEditingId(style.id)
    setEditForm({
      title: style.title,
      description: style.description ?? '',
      guidance: style.guidance,
      exampleText: style.exampleText ?? '',
    })
  }

  const handleSaveEdit = () => {
    if (!editingId || !editForm.title.trim()) return
    onUpdate({
      id: editingId,
      title: editForm.title.trim(),
      description: editForm.description.trim(),
      guidance: editForm.guidance.trim(),
      exampleText: editForm.exampleText.trim(),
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

  if (styles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          {messages.pages.styles.empty}
        </h3>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" ref={menuRef}>
      {styles.map((style, index) => (
        <article
          key={style.id}
          className={`group bg-card border border-border rounded-xl p-5 hover:shadow-medium hover:border-foreground/10 transition-all duration-200 animate-fade-in ${editingId === style.id ? 'col-span-full' : ''}`}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {editingId === style.id ? (
            /* Edit Form */
            <div className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.styleName}</label>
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
                  placeholder="描述这个风格的特点..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">{messages.common.styleGuidance}</label>
                <textarea
                  value={editForm.guidance}
                  onChange={(e) => setEditForm({ ...editForm, guidance: e.target.value })}
                  rows={10}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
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
                  {messages.common.save}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-accent" />
                </div>
                <div className="relative">
                  <button
                    onClick={() => setMenuOpenId(menuOpenId === style.id ? null : style.id)}
                    className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  {menuOpenId === style.id && (
                    <div className="absolute right-0 top-full mt-1 w-32 bg-card border border-border rounded-lg shadow-medium overflow-hidden z-10 animate-fade-in">
                      <button
                        onClick={() => handleEditClick(style)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        {messages.common.edit}
                      </button>
                      <button
                        onClick={() => handleDelete(style.id)}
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
              <h3 className="font-semibold text-foreground mb-1">{style.title}</h3>
              {style.description && (
                <p className="text-sm text-muted-foreground mb-3">{style.description}</p>
              )}

              {/* Guidance Preview */}
              <div className="bg-muted/50 rounded-lg p-3 mb-4">
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {style.guidance}
                </p>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">
                  {messages.common.styleId}: {style.id.slice(-6)}
                </span>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/15 rounded-md transition-colors">
                  <Check className="w-3 h-3" />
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
