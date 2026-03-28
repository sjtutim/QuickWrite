import { useMessages } from '../../i18n/use-locale'
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

type StylePanelProps = {
  title?: string
  guidance: string
}

export function StylePanel({ title = 'Active Style', guidance }: StylePanelProps) {
  const messages = useMessages()
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="border-b border-border">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
          </div>
          <div className="text-left">
            <span className="text-sm font-medium text-foreground block">{title}</span>
            <span className="text-xs text-muted-foreground">AI 写作风格</span>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>
      
      {/* Content */}
      {isExpanded && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-sm text-foreground leading-relaxed">{guidance}</p>
          </div>
          
          {/* Quick Actions */}
          <div className="flex gap-2 mt-3">
            <button className="flex-1 px-3 py-1.5 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/15 rounded-md transition-colors">
              调整风格
            </button>
            <button className="flex-1 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-md transition-colors">
              更换风格
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
