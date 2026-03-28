import { StyleList } from '../components/styles/style-list'
import type { Style } from '../features/styles/types'

const sampleStyles: Style[] = [
  {
    id: 'sample-style',
    title: 'Formal Business',
    description: 'Reserved and professional tone.',
    guidance: 'Use formal and concise language.',
    exampleText: 'We are pleased to announce...',
  },
]

export function StylesPage() {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Styles</p>
        <h2 className="text-2xl font-semibold text-stone-900">Reusable writing voices</h2>
      </header>
      <StyleList styles={sampleStyles} />
    </section>
  )
}
