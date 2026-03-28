import { useState } from 'react'
import { TemplateList } from '../components/templates/template-list'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'

export function TemplatesPage() {
  const messages = useMessages()
  const { createTemplate, templates } = useFakeAppStore()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [body, setBody] = useState('<p>标题</p><p>正文</p>')

  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.pages.templates.eyebrow}</p>
        <h2 className="text-2xl font-semibold text-stone-900">{messages.pages.templates.title}</h2>
      </header>
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="text-lg font-semibold text-stone-900">新建模板</h3>
        <div className="mt-4 grid gap-4">
          <label className="grid gap-2 text-sm text-stone-700">
            模板名称
            <input
              className="rounded-xl border border-stone-300 px-3 py-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-stone-700">
            模板描述
            <input
              className="rounded-xl border border-stone-300 px-3 py-2"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-stone-700">
            模板正文
            <textarea
              className="min-h-28 rounded-xl border border-stone-300 px-3 py-2"
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
          </label>
          <button
            type="button"
            className="inline-flex w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
            onClick={() => {
              if (!title.trim()) {
                return
              }
              createTemplate({
                title: title.trim(),
                description: description.trim(),
                body: body.trim(),
              })
              setTitle('')
              setDescription('')
              setBody('<p>标题</p><p>正文</p>')
            }}
          >
            {messages.common.create}
          </button>
        </div>
      </div>
      <TemplateList templates={templates} />
    </section>
  )
}
