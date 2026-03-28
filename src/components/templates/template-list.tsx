import type { Template } from '../../features/templates/types'
import { useMessages } from '../../i18n/use-locale'

type TemplateListProps = {
  templates: Template[]
}

export function TemplateList({ templates }: TemplateListProps) {
  const messages = useMessages()

  if (templates.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-sm text-stone-500">
        {messages.pages.templates.empty}
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {templates.map((template) => (
        <article
          key={template.id}
          className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4"
        >
          <h3 className="text-lg font-semibold text-stone-900">{template.title}</h3>
          {template.description ? (
            <p className="mt-2 text-sm leading-6 text-stone-600">{template.description}</p>
          ) : null}
        </article>
      ))}
    </div>
  )
}
