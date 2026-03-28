import type { MaterialSearchResult } from '../../features/materials/types'

type MaterialSearchPanelProps = {
  results: MaterialSearchResult[]
}

export function MaterialSearchPanel({ results }: MaterialSearchPanelProps) {
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">Search Results</h3>
      <div className="mt-4 grid gap-3">
        {results.map((result) => (
          <article key={result.id} className="rounded-xl bg-stone-50 px-4 py-3">
            <p className="text-sm font-medium text-stone-900">{result.title}</p>
            <p className="mt-2 text-sm text-stone-600">{result.snippet}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
