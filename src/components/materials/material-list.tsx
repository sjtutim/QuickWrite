import type { Material } from '../../features/materials/types'
import { FileText, CheckCircle2, Loader2, AlertCircle, Clock, MoreHorizontal } from 'lucide-react'

const statusIcons = {
  pending: Clock,
  processing: Loader2,
  completed: CheckCircle2,
  failed: AlertCircle,
}

const statusColors: Record<string, string> = {
  pending: 'text-muted-foreground',
  processing: 'text-accent',
  completed: 'text-green-500',
  failed: 'text-red-500',
}

const statusLabels: Record<string, string> = {
  pending: '等待处理',
  processing: '处理中',
  completed: '可用',
  failed: '处理失败',
}

type MaterialListProps = {
  materials: Material[]
}

export function MaterialList({ materials }: MaterialListProps) {
  if (materials.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          还没有材料
        </h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm">
          导入文档作为参考材料，AI 会在写作时智能引用相关内容
        </p>
      </div>
    )
  }

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-muted/50 border-b border-border">
          <tr>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">名称</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">状态</th>
            <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">更新时间</th>
            <th className="w-10"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {materials.map((material, index) => {
            const status = material.extractionStatus || 'pending'
            const StatusIcon = statusIcons[status as keyof typeof statusIcons] || Clock
            const statusColor = statusColors[status] || 'text-muted-foreground'
            const statusLabel = statusLabels[status] || status
            
            return (
              <tr 
                key={material.id} 
                className="hover:bg-muted/30 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-accent" />
                    </div>
                    <span className="font-medium text-foreground text-sm">{material.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    <StatusIcon className={`w-3.5 h-3.5 ${status === 'processing' ? 'animate-spin' : ''} ${statusColor}`} />
                    <span className={statusColor}>
                      {statusLabel}
                    </span>
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  -
                </td>
                <td className="px-4 py-3">
                  <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
