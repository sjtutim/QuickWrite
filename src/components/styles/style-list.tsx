import type { Style } from '../../features/styles/types'
import { useMessages } from '../../i18n/use-locale'
import { Sparkles, MoreHorizontal, Check } from 'lucide-react'

type StyleListProps = {
  styles: Style[]
}

export function StyleList({ styles }: StyleListProps) {
  const messages = useMessages()

  if (styles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          还没有风格
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          创建自定义写作风格，让 AI 按照你喜欢的方式写作
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {styles.map((style, index) => (
        <article 
          key={style.id} 
          className="group bg-card border border-border rounded-xl p-5 hover:shadow-medium hover:border-foreground/10 transition-all duration-200 animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors opacity-0 group-hover:opacity-100">
              <MoreHorizontal className="w-4 h-4" />
            </button>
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
              风格 ID: {style.id.slice(-6)}
            </span>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent bg-accent/10 hover:bg-accent/15 rounded-md transition-colors">
              <Check className="w-3 h-3" />
              使用
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
