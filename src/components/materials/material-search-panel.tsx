import type { MaterialSearchResult } from '../../features/materials/types'
import { useMessages } from '../../i18n/use-locale'

type MaterialSearchPanelProps = {
  results: MaterialSearchResult[]
  query?: string
  onQueryChange?: (nextValue: string) => void
}

export function MaterialSearchPanel({ results, query = '', onQueryChange }: MaterialSearchPanelProps) {
  const messages = useMessages()

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">{messages.pages.materials.searchResults}</h3>
      <label className="mt-4 grid gap-2 text-sm text-stone-700">
        搜索素材
        <input
          className="rounded-xl border border-stone-300 px-3 py-2"
          value={query}
          onChange={(event) => onQueryChange?.(event.target.value)}
        />
      </label>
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
