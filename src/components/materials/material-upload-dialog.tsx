import { useState, useRef } from 'react'
import { useMessages } from '../../i18n/use-locale'
import { X, Upload, FileText, AlertCircle, Plus } from 'lucide-react'

type MaterialUploadDialogProps = {
  onImport: (input: { title: string; content: string; tags: string[] }) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function MaterialUploadDialog({
  onImport,
  open: controlledOpen,
  onOpenChange
}: MaterialUploadDialogProps) {
  const messages = useMessages()
  const [internalOpen, setInternalOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setOpen = isControlled ? onOpenChange! : setInternalOpen

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim()
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag])
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError(messages.common.errorFillTitleAndContent)
      return
    }

    onImport({
      title: title.trim(),
      content: content.trim(),
      tags,
    })

    setTitle('')
    setContent('')
    setTags([])
    setTagInput('')
    setError(null)
    setOpen(false)
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''))
      const reader = new FileReader()
      reader.onload = (event) => {
        setContent(event.target?.result as string)
      }
      reader.readAsText(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && (file.type === 'text/plain' || file.name.endsWith('.md') || file.name.endsWith('.txt'))) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''))
      const reader = new FileReader()
      reader.onload = (event) => {
        setContent(event.target?.result as string)
      }
      reader.readAsText(file)
    } else {
      setError('请上传文本文件 (.txt, .md)')
    }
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
      <div className="relative w-full max-w-lg bg-card border border-border rounded-xl shadow-hover animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-foreground">{messages.common.importMaterial}</h2>
          <button 
            onClick={() => setOpen(false)}
            className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          
          {/* Title Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">{messages.common.materialName}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={messages.common.materialNamePlaceholder}
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
            />
          </div>
          
          {/* Content Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">{messages.common.content}</label>
            
            {/* Drop Zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-lg p-4 transition-colors ${
                isDragging 
                  ? 'border-accent bg-accent/5' 
                  : 'border-border hover:border-foreground/20'
              }`}
            >
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={messages.common.contentPlaceholder}
                rows={6}
                className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-muted-foreground"
              />
              
              {/* Upload Hint */}
              {!content && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <Upload className="w-8 h-8 text-muted-foreground/50 mb-2" />
                  <p className="text-xs text-muted-foreground">{messages.common.import}</p>
                </div>
              )}
            </div>
            
            {/* File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.doc,.docx"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs text-accent hover:underline"
            >
              {messages.common.import}
            </button>
          </div>

          {/* Tags Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">{messages.common.tags}</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-xs font-medium"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:bg-accent/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder={messages.common.inputTagsHint}
                className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-3 py-2 bg-muted hover:bg-muted/80 border border-border rounded-lg text-sm transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground">{messages.common.addTagsDescription}</p>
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
              disabled={!title.trim() || !content.trim()}
              className="flex-1 px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {messages.common.import}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
