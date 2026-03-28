import type { Style } from '../../features/styles/types'
import { useMessages } from '../../i18n/use-locale'

type StyleListProps = {
  styles: Style[]
}

export function StyleList({ styles }: StyleListProps) {
  const messages = useMessages()

  if (styles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-sm text-stone-500">
        {messages.pages.styles.empty}
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {styles.map((style) => (
        <article key={style.id} className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
          <h3 className="text-lg font-semibold text-stone-900">{style.title}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">{style.guidance}</p>
        </article>
      ))}
    </div>
  )
}
