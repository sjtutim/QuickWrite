import { useState, useRef } from 'react'
import { useMessages } from '../../i18n/use-locale'
import { X, Upload, FileText, AlertCircle } from 'lucide-react'

type MaterialUploadDialogProps = {
  onImport: (input: { title: string; content: string }) => void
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
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const isControlled = controlledOpen !== undefined
  const isOpen = isControlled ? controlledOpen : internalOpen
  const setOpen = isControlled ? onOpenChange! : setInternalOpen

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setError('请填写标题和内容')
      return
    }
    
    onImport({
      title: title.trim(),
      content: content.trim(),
    })
    
    setTitle('')
    setContent('')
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
          <h2 className="font-semibold text-foreground">导入材料</h2>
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
            <label className="text-sm font-medium text-foreground">材料名称</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入材料名称..."
              className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
            />
          </div>
          
          {/* Content Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">内容</label>
            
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
                placeholder="粘贴内容或拖拽文件到此处..."
                rows={6}
                className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-muted-foreground"
              />
              
              {/* Upload Hint */}
              {!content && (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <Upload className="w-8 h-8 text-muted-foreground/50 mb-2" />
                  <p className="text-xs text-muted-foreground">拖拽文件或点击上传</p>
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
              或选择文件上传
            </button>
          </div>
          
          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !content.trim()}
              className="flex-1 px-4 py-2 text-sm font-medium text-background bg-foreground hover:bg-foreground/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              导入
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
