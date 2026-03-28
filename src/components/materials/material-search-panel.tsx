import type { MaterialSearchResult } from '../../features/materials/types'
import { useMessages } from '../../i18n/use-locale'
import { Search, FileText, Quote } from 'lucide-react'

type MaterialSearchPanelProps = {
  results: MaterialSearchResult[]
  query?: string
  onQueryChange?: (nextValue: string) => void
}

export function MaterialSearchPanel({ results, query, onQueryChange }: MaterialSearchPanelProps) {
  const messages = useMessages()

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange?.(e.target.value)}
          placeholder="搜索知识库..."
          className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
        />
        {query && (
          <button
            onClick={() => onQueryChange?.('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <span className="text-xs">清除</span>
          </button>
        )}
      </div>

      {/* Search Results */}
      {query && results.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            找到 {results.length} 个相关结果
          </p>
          <div className="space-y-1 max-h-60 overflow-y-auto scrollbar-thin">
            {results.map((result) => (
              <button
                key={result.id}
                className="w-full text-left p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group"
              >
                <div className="flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-accent transition-colors">
                      {result.title}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                      {result.snippet}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {query && results.length === 0 && (
        <div className="text-center py-6">
          <Quote className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">未找到相关结果</p>
        </div>
      )}
      
      {!query && (
        <div className="text-center py-4 px-3 bg-muted/30 rounded-lg">
          <p className="text-xs text-muted-foreground leading-relaxed">
            输入关键词搜索知识库中的材料，或按 <kbd className="px-1 py-0.5 bg-background rounded text-[10px] border">@</kbd> 在编辑器中快速引用
          </p>
        </div>
      )}
    </div>
  )
}
