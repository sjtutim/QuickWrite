import { MaterialSearchPanel } from '../materials/material-search-panel'
import type { Material, MaterialSearchResult } from '../../features/materials/types'

type MaterialPanelProps = {
  materials: Material[]
  searchResults: MaterialSearchResult[]
}

export function MaterialPanel({ materials, searchResults }: MaterialPanelProps) {
  return (
    <section className="grid gap-4">
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="text-lg font-semibold text-stone-900">Reference Materials</h3>
        <div className="mt-4 grid gap-3">
          {materials.map((material) => (
            <div key={material.id} className="rounded-xl bg-stone-50 px-4 py-3">
              <p className="text-sm font-medium text-stone-900">{material.title}</p>
              <p className="mt-1 text-xs text-stone-600">{material.extractionStatus}</p>
            </div>
          ))}
        </div>
      </div>
      <MaterialSearchPanel results={searchResults} />
    </section>
  )
}
