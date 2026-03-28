import { MaterialSearchPanel } from '../materials/material-search-panel'
import type { Material, MaterialSearchResult } from '../../features/materials/types'
import { useMessages } from '../../i18n/use-locale'
import { Library, FileText, CheckCircle2, Loader2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

type MaterialPanelProps = {
  materials: Material[]
  searchResults: MaterialSearchResult[]
  query?: string
  onQueryChange?: (nextValue: string) => void
}

const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  pending: Loader2,
  processing: Loader2,
  completed: CheckCircle2,
  failed: AlertCircle,
}

const statusColors: Record<string, string> = {
  pending: 'text-muted-foreground',
  processing: 'text-accent animate-spin',
  completed: 'text-green-500',
  failed: 'text-red-500',
}

const statusLabels: Record<string, string> = {
  pending: '等待处理',
  processing: '处理中',
  completed: '已完成',
  failed: '处理失败',
}

export function MaterialPanel({ materials, searchResults, query, onQueryChange }: MaterialPanelProps) {
  const messages = useMessages()
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div>
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-muted rounded-lg flex items-center justify-center">
            <Library className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="text-left">
            <span className="text-sm font-medium text-foreground block">
              {messages.pages.workspace.referenceMaterials}
            </span>
            <span className="text-xs text-muted-foreground">{materials.length} 个材料</span>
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
        <div className="px-4 pb-4 space-y-3 animate-fade-in">
          {/* Materials List */}
          {materials.length > 0 && (
            <div className="space-y-1">
              {materials.slice(0, 3).map((material) => {
                const status = material.extractionStatus || 'pending'
                const StatusIcon = statusIcons[status] || Loader2
                return (
                  <div 
                    key={material.id} 
                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors group cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground truncate">{material.title}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <StatusIcon className={`w-3 h-3 ${statusColors[status]}`} />
                        {statusLabels[status] || status}
                      </p>
                    </div>
                  </div>
                )
              })}
              {materials.length > 3 && (
                <button className="w-full text-center text-xs text-muted-foreground hover:text-foreground py-1 transition-colors">
                  查看全部 {materials.length} 个材料
                </button>
              )}
            </div>
          )}
          
          {/* Search Panel */}
          <MaterialSearchPanel 
            results={searchResults} 
            query={query} 
            onQueryChange={onQueryChange} 
          />
        </div>
      )}
    </div>
  )
}
