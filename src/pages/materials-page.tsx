import { MaterialList } from '../components/materials/material-list'
import { MaterialSearchPanel } from '../components/materials/material-search-panel'
import { MaterialUploadDialog } from '../components/materials/material-upload-dialog'
import type { Material, MaterialSearchResult } from '../features/materials/types'

const sampleMaterials: Material[] = [
  { id: 'm1', title: 'launch-plan.pdf', extractionStatus: 'processing' },
  { id: 'm2', title: 'brief.docx', extractionStatus: 'succeeded' },
]

const sampleResults: MaterialSearchResult[] = [
  { id: 'm1', title: 'launch-plan.pdf', snippet: 'Shanghai event planning and venue notes' },
]

export function MaterialsPage() {
  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Materials</p>
        <h2 className="text-2xl font-semibold text-stone-900">Reference library with local extraction status</h2>
      </header>
      <MaterialUploadDialog />
      <MaterialList materials={sampleMaterials} />
      <MaterialSearchPanel results={sampleResults} />
    </section>
  )
}
