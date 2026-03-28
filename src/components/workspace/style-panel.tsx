import { useMessages } from '../../i18n/use-locale'

type StylePanelProps = {
  title?: string
  guidance: string
}

export function StylePanel({ title = 'Active Style', guidance }: StylePanelProps) {
  const messages = useMessages()

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">{messages.pages.workspace.styleGuidance}</h3>
      <p className="mt-2 text-sm font-medium text-stone-800">{title}</p>
      <p className="mt-3 text-sm leading-6 text-stone-600">{guidance}</p>
    </section>
  )
}
