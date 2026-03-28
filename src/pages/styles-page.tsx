import { useState } from 'react'
import { StyleList } from '../components/styles/style-list'
import { useMessages } from '../i18n/use-locale'
import { useFakeAppStore } from '../store/fake-app-store'

export function StylesPage() {
  const messages = useMessages()
  const { createStyle, styles } = useFakeAppStore()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [guidance, setGuidance] = useState(messages.pages.styles.sampleGuidance)
  const [exampleText, setExampleText] = useState(messages.pages.styles.sampleExample)

  return (
    <section className="grid gap-6">
      <header className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.pages.styles.eyebrow}</p>
        <h2 className="text-2xl font-semibold text-stone-900">{messages.pages.styles.title}</h2>
      </header>
      <div className="rounded-2xl border border-stone-200 bg-white p-5">
        <h3 className="text-lg font-semibold text-stone-900">新建风格</h3>
        <div className="mt-4 grid gap-4">
          <label className="grid gap-2 text-sm text-stone-700">
            风格名称
            <input
              className="rounded-xl border border-stone-300 px-3 py-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-stone-700">
            风格描述
            <input
              className="rounded-xl border border-stone-300 px-3 py-2"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-stone-700">
            风格指引
            <textarea
              className="min-h-24 rounded-xl border border-stone-300 px-3 py-2"
              value={guidance}
              onChange={(event) => setGuidance(event.target.value)}
            />
          </label>
          <label className="grid gap-2 text-sm text-stone-700">
            示例文本
            <textarea
              className="min-h-24 rounded-xl border border-stone-300 px-3 py-2"
              value={exampleText}
              onChange={(event) => setExampleText(event.target.value)}
            />
          </label>
          <button
            type="button"
            className="inline-flex w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
            onClick={() => {
              if (!title.trim()) {
                return
              }
              createStyle({
                title: title.trim(),
                description: description.trim(),
                guidance: guidance.trim(),
                exampleText: exampleText.trim(),
              })
              setTitle('')
              setDescription('')
            }}
          >
            {messages.common.create}
          </button>
        </div>
      </div>
      <StyleList styles={styles} />
    </section>
  )
}
