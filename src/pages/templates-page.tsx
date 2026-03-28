import { TemplateList } from '../components/templates/template-list'
import type { Template } from '../features/templates/types'

const sampleTemplates: Template[] = [
  {
    id: 'sample-template',
    title: 'Press Release',
    description: 'A structured public announcement template.',
    body: '<p>Headline</p><p>Body</p>',
  },
]

export function TemplatesPage() {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">Templates</p>
        <h2 className="text-2xl font-semibold text-stone-900">Reusable writing structures</h2>
      </header>
      <TemplateList templates={sampleTemplates} />
    </section>
  )
}
