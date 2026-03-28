import { useState, useRef, useEffect } from 'react'
import type { Template } from '../../features/templates/types'
import type { Style } from '../../features/styles/types'
import { useMessages } from '../../i18n/use-locale'
import { X, ChevronDown, FileText, Sparkles } from 'lucide-react'

type ProjectFormDialogProps = {
  templates: Template[]
  styles: Style[]
  onCreate: (input: { name: string; description?: string; templateId: string | null; styleId: string | null }) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function ProjectFormDialog({
  templates,
  styles,
  onCreate,
  open: controlledOpen,
  onOpenChange
}: ProjectFormDialogProps) {
  const messages = useMessages()
  const [internalOpen, setInternalOpen] = useState(false)
  const [name, setName] = useState('')
  const [templateId, setTemplateId] = useState<string>('')
  const [styleId, setStyleId] = useState<string>('')
  const [showTemplates, setShowTemplates] = useState(false)
  const [showStyles, setShowStyles] = useState(false)

  const templateRef = useRef<HTMLDivElement>(null)
  const styleRef = useRef<HTMLDivElement>(null)

  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setOpen = isControlled ? onOpenChange! : setInternalOpen

  const selectedTemplate = templates.find(t => t.id === templateId)
  const selectedStyle = styles.find(s => s.id === styleId)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (templateRef.current && !templateRef.current.contains(event.target as Node)) {
        setShowTemplates(false)
      }
      if (styleRef.current && !styleRef.current.contains(event.target as Node)) {
        setShowStyles(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    onCreate({
      name: name.trim(),
      templateId: templateId || null,
      styleId: styleId || null,
    })

    setName('')
    setTemplateId('')
    setStyleId('')
    setOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-md bg-card border border-border rounded-xl shadow-hover animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">{messages.common.newProject}</h2>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Project Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">{messages.common.projectName}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={messages.common.projectNamePlaceholder}
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              autoFocus
            />
          </div>

          {/* Template Selection */}
          <div className="space-y-2" ref={templateRef}>
            <label className="text-sm font-medium text-foreground">{messages.common.templateName}</label>
            <button
              type="button"
              onClick={() => setShowTemplates(!showTemplates)}
              className="w-full flex items-center justify-between px-3 py-2.5 bg-background border border-border rounded-lg text-sm hover:border-foreground/20 transition-colors"
            >
              <span className={selectedTemplate ? 'text-foreground' : 'text-muted-foreground'}>
                {selectedTemplate ? selectedTemplate.title : messages.common.selectTemplateOptional}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${showTemplates ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown with smooth transition */}
            <div
              className={`overflow-hidden transition-all duration-200 ease-out ${
                showTemplates ? 'max-h-48 opacity-100 mt-1' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="border border-border rounded-lg overflow-hidden bg-background">
                <button
                  type="button"
                  onClick={() => { setTemplateId(''); setShowTemplates(false) }}
                  className={`w-full px-3 py-2 text-sm text-left hover:bg-muted transition-colors ${!templateId ? 'bg-accent/10 text-accent' : ''}`}
                >
                  {messages.common.noTemplate}
                </button>
                {templates.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => { setTemplateId(template.id); setShowTemplates(false) }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-muted transition-colors ${templateId === template.id ? 'bg-accent/10 text-accent' : ''}`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {template.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Style Selection */}
          <div className="space-y-2" ref={styleRef}>
            <label className="text-sm font-medium text-foreground">{messages.common.styleName}</label>
            <button
              type="button"
              onClick={() => setShowStyles(!showStyles)}
              className="w-full flex items-center justify-between px-3 py-2.5 bg-background border border-border rounded-lg text-sm hover:border-foreground/20 transition-colors"
            >
              <span className={selectedStyle ? 'text-foreground' : 'text-muted-foreground'}>
                {selectedStyle ? selectedStyle.title : messages.common.selectStyleOptional}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${showStyles ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown with smooth transition */}
            <div
              className={`overflow-hidden transition-all duration-200 ease-out ${
                showStyles ? 'max-h-48 opacity-100 mt-1' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="border border-border rounded-lg overflow-hidden bg-background">
                <button
                  type="button"
                  onClick={() => { setStyleId(''); setShowStyles(false) }}
                  className={`w-full px-3 py-2 text-sm text-left hover:bg-muted transition-colors ${!styleId ? 'bg-accent/10 text-accent' : ''}`}
                >
                  {messages.common.noStyle}
                </button>
                {styles.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => { setStyleId(style.id); setShowStyles(false) }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-muted transition-colors ${styleId === style.id ? 'bg-accent/10 text-accent' : ''}`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {style.title}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-lg transition-colors"
            >
              {messages.common.cancel}
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {messages.common.create}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
