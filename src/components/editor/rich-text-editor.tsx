import { useState, useRef, useEffect } from 'react'
import { useMessages } from '../../i18n/use-locale'
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Quote, 
  Code,
  Link,
  Heading1,
  Heading2,
  Sparkles
} from 'lucide-react'

type RichTextEditorProps = {
  initialHtml: string
  onChange: (html: string) => void
}

export function RichTextEditor({ initialHtml, onChange }: RichTextEditorProps) {
  const [html, setHtml] = useState(initialHtml)
  const [isFocused, setIsFocused] = useState(false)
  const [showAiToolbar, setShowAiToolbar] = useState(false)
  const [toolbarPosition, setToolbarPosition] = useState({ x: 0, y: 0 })
  const editorRef = useRef<HTMLDivElement>(null)
  const messages = useMessages()

  // Handle AI toolbar on text selection
  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection()
      const text = selection?.toString().trim()
      
      if (text && text.length > 0 && editorRef.current && selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0)
        const rect = range.getBoundingClientRect()
        const editorRect = editorRef.current.getBoundingClientRect()
        
        setToolbarPosition({
          x: rect.left - editorRect.left + rect.width / 2,
          y: rect.top - editorRect.top - 48
        })
        setShowAiToolbar(true)
      } else {
        setShowAiToolbar(false)
      }
    }

    document.addEventListener('selectionchange', handleSelectionChange)
    return () => document.removeEventListener('selectionchange', handleSelectionChange)
  }, [])

  const handleInput = (event: React.FormEvent<HTMLDivElement>) => {
    const nextHtml = event.currentTarget.innerHTML
    setHtml(nextHtml)
    onChange(nextHtml)
  }

  const execCommand = (command: string, value: string = '') => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }

  const toolbarButtons = [
    { icon: Bold, command: 'bold', title: '粗体' },
    { icon: Italic, command: 'italic', title: '斜体' },
    null, // separator
    { icon: Heading1, command: 'formatBlock', value: 'H1', title: '标题 1' },
    { icon: Heading2, command: 'formatBlock', value: 'H2', title: '标题 2' },
    null,
    { icon: List, command: 'insertUnorderedList', title: '无序列表' },
    { icon: ListOrdered, command: 'insertOrderedList', title: '有序列表' },
    null,
    { icon: Quote, command: 'formatBlock', value: 'BLOCKQUOTE', title: '引用' },
    { icon: Code, command: 'formatBlock', value: 'PRE', title: '代码块' },
    { icon: Link, command: 'createLink', value: 'https://', title: '链接' },
  ]

  return (
    <div className="relative">
      {/* Floating AI Toolbar */}
      {showAiToolbar && (
        <div 
          className="absolute z-50 bg-card border border-border rounded-lg shadow-hover p-1.5 flex items-center gap-1 animate-scale-in"
          style={{ 
            left: toolbarPosition.x, 
            top: toolbarPosition.y,
            transform: 'translateX(-50%)'
          }}
        >
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-accent/10 rounded-md transition-colors">
            <Sparkles className="w-3.5 h-3.5" />
            续写
          </button>
          <div className="w-px h-4 bg-border mx-1" />
          <button className="px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
            改写
          </button>
          <button className="px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
            总结
          </button>
          <button className="px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
            解释
          </button>
        </div>
      )}

      {/* Editor Container */}
      <div 
        className={`bg-card border rounded-xl transition-all duration-200 ${
          isFocused 
            ? 'border-accent/30 ring-2 ring-accent/10' 
            : 'border-border hover:border-foreground/10'
        }`}
      >
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-2 border-b border-border">
          {toolbarButtons.map((button, index) => {
            if (button === null) {
              return <div key={index} className="w-px h-4 bg-border mx-1" />
            }
            const Icon = button.icon
            return (
              <button
                key={button.command + button.value}
                onClick={() => execCommand(button.command, button.value)}
                className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                title={button.title}
              >
                <Icon className="w-4 h-4" />
              </button>
            )
          })}
        </div>
        
        {/* Content Editable */}
        <div
          ref={editorRef}
          aria-label={messages.common.richTextEditor}
          className="min-h-[400px] px-5 py-4 editor-content outline-none"
          contentEditable
          suppressContentEditableWarning
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onInput={handleInput}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  )
}
