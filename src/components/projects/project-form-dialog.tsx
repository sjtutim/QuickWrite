import { useState } from 'react'
import type { Style } from '../../features/styles/types'
import type { Template } from '../../features/templates/types'
import { useMessages } from '../../i18n/use-locale'
import { CategorySelect } from '../shared/category-select'

type ProjectFormDialogProps = {
  open?: boolean
  templates: Template[]
  styles: Style[]
  onCreate: (input: {
    name: string
    description: string
    templateId?: string | null
    styleId?: string | null
  }) => void
}

export function ProjectFormDialog({
  open = true,
  templates,
  styles,
  onCreate,
}: ProjectFormDialogProps) {
  const messages = useMessages()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [templateId, setTemplateId] = useState<string | null>(templates[0]?.id ?? null)
  const [styleId, setStyleId] = useState<string | null>(styles[0]?.id ?? null)

  if (!open) {
    return null
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">{messages.pages.projects.newProject}</h3>
      <form
        className="mt-4 grid gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (!name.trim()) {
            return
          }

          onCreate({
            name: name.trim(),
            description: description.trim(),
            templateId,
            styleId,
          })
          setName('')
          setDescription('')
        }}
      >
        <label className="grid gap-2 text-sm text-stone-700">
          {messages.pages.projects.projectName}
          <input
            className="rounded-xl border border-stone-300 px-3 py-2"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-700">
          {messages.pages.projects.description}
          <textarea
            className="min-h-24 rounded-xl border border-stone-300 px-3 py-2"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-700">
          模板
          <CategorySelect
            categories={templates.map((template) => ({ id: template.id, label: template.title }))}
            value={templateId}
            onChange={setTemplateId}
            ariaLabel="模板"
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-700">
          风格
          <CategorySelect
            categories={styles.map((style) => ({ id: style.id, label: style.title }))}
            value={styleId}
            onChange={setStyleId}
            ariaLabel="风格"
          />
        </label>
        <button
          type="submit"
          className="inline-flex w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
        >
          {messages.common.create}
        </button>
      </form>
    </div>
  )
}
