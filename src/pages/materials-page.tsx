import { useState } from 'react'
import { MaterialList } from '../components/materials/material-list'
import { MaterialSearchPanel } from '../components/materials/material-search-panel'
import { MaterialUploadDialog } from '../components/materials/material-upload-dialog'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'

export function MaterialsPage() {
  const messages = useMessages()
  const { importMaterial, materials, searchMaterials } = useFakeAppStore()
  const [query, setQuery] = useState('')
  const results = searchMaterials(query)

  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.pages.materials.eyebrow}</p>
        <h2 className="text-2xl font-semibold text-stone-900">{messages.pages.materials.title}</h2>
      </header>
      <MaterialUploadDialog onImport={importMaterial} />
      <MaterialList materials={materials} />
      <MaterialSearchPanel query={query} onQueryChange={setQuery} results={results} />
    </section>
  )
}
