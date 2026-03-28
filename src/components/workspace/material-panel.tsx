import { MaterialSearchPanel } from '../materials/material-search-panel'
import type { Material, MaterialSearchResult } from '../../features/materials/types'
import { useMessages } from '../../i18n/use-locale'

type MaterialPanelProps = {
  materials: Material[]
  searchResults: MaterialSearchResult[]
  query?: string
  onQueryChange?: (nextValue: string) => void
}

export function MaterialPanel({ materials, searchResults, query, onQueryChange }: MaterialPanelProps) {
  const messages = useMessages()

  return (
    <section className="grid gap-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="text-lg font-semibold text-stone-900">{messages.pages.workspace.referenceMaterials}</h3>
        <div className="mt-4 grid gap-3">
          {materials.map((material) => (
            <div key={material.id} className="rounded-xl bg-stone-50 px-4 py-3">
              <p className="text-sm font-medium text-stone-900">{material.title}</p>
              <p className="mt-1 text-xs text-stone-600">
                {messages.materialStatus[material.extractionStatus] ?? material.extractionStatus}
              </p>
            </div>
          ))}
        </div>
      </div>
      <MaterialSearchPanel results={searchResults} query={query} onQueryChange={onQueryChange} />
    </section>
  )
}
