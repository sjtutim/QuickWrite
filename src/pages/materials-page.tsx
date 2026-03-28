import { useState } from 'react'
import { MaterialList } from '../components/materials/material-list'
import { MaterialUploadDialog } from '../components/materials/material-upload-dialog'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { Plus, Upload, Search } from 'lucide-react'

export function MaterialsPage() {
  const messages = useMessages()
  const { importMaterial, materials, searchMaterials } = useFakeAppStore()
  const [query, setQuery] = useState('')
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const results = searchMaterials(query)

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
              {messages.pages.materials.eyebrow}
            </p>
            <h1 className="text-2xl font-semibold text-foreground">
              {messages.pages.materials.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索材料..."
                className="w-64 pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>
            <button 
              onClick={() => setIsUploadOpen(true)}
              className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              <Upload className="w-4 h-4" />
              导入材料
            </button>
          </div>
        </div>
      </div>
      
      {/* Materials List */}
      <MaterialList materials={query ? results.map(r => ({ 
        id: r.id, 
        title: r.title, 
        content: r.snippet,
        extractionStatus: 'completed'
      })) : materials} />
      
      {/* Upload Dialog */}
      <MaterialUploadDialog 
        onImport={importMaterial}
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
      />
    </div>
  )
}
