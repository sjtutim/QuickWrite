import { useState, useMemo } from 'react'
import { MaterialList } from '../components/materials/material-list'
import { MaterialUploadDialog } from '../components/materials/material-upload-dialog'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'
import { Plus, Upload, Search, X } from 'lucide-react'

export function MaterialsPage() {
  const messages = useMessages()
  const { importMaterial, materials, searchMaterials } = useFakeAppStore()
  const [query, setQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [isUploadOpen, setIsUploadOpen] = useState(false)

  // Get all unique tags from materials
  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    materials.forEach((material) => {
      material.tags.forEach((tag) => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }, [materials])

  // Filter materials by query and selected tags
  const filteredMaterials = useMemo(() => {
    let result = materials

    // Filter by search query
    if (query) {
      const searchResults = searchMaterials(query)
      const searchIds = new Set(searchResults.map((r) => r.id))
      result = result.filter((m) => searchIds.has(m.id))
    }

    // Filter by selected tags
    if (selectedTags.length > 0) {
      result = result.filter((m) =>
        selectedTags.every((tag) => m.tags.includes(tag))
      )
    }

    return result
  }, [materials, query, selectedTags, searchMaterials])

  const handleTagClick = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const clearTags = () => {
    setSelectedTags([])
  }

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
                placeholder={messages.common.searchPlaceholder}
                className="w-64 pl-9 pr-3 py-2 bg-card border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
              />
            </div>
            <button
              onClick={() => setIsUploadOpen(true)}
              className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors"
            >
              <Upload className="w-4 h-4" />
              {messages.common.importMaterial}
            </button>
          </div>
        </div>
      </div>

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-muted-foreground">{messages.common.tagFilter}：</span>
            {selectedTags.length > 0 && (
              <button
                onClick={clearTags}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                {messages.common.clearFilter}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Tags Indicator */}
      {selectedTags.length > 0 && (
        <div className="mb-4 text-sm text-muted-foreground">
          显示包含标签 {selectedTags.map((tag) => `"${tag}"`).join(', ')} 的材料
        </div>
      )}

      {/* Materials List */}
      <MaterialList materials={filteredMaterials} />

      {/* Upload Dialog */}
      <MaterialUploadDialog
        onImport={importMaterial}
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
      />
    </div>
  )
}
