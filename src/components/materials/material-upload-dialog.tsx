import { useState } from 'react'
import { useMessages } from '../../i18n/use-locale'

type MaterialUploadDialogProps = {
  onImport: (input: { title: string; content: string }) => void
}

export function MaterialUploadDialog({ onImport }: MaterialUploadDialogProps) {
  const messages = useMessages()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">{messages.pages.materials.importTitle}</h3>
      <p className="mt-2 text-sm text-stone-600">{messages.pages.materials.importHint}</p>
      <div className="mt-4 grid gap-3">
        <label className="grid gap-2 text-sm text-stone-700">
          素材名称
          <input
            className="rounded-xl border border-stone-300 px-3 py-2"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-700">
          素材内容
          <textarea
            className="min-h-24 rounded-xl border border-stone-300 px-3 py-2"
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="inline-flex w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
          onClick={() => {
            if (!title.trim()) {
              return
            }
            onImport({ title: title.trim(), content: content.trim() })
            setTitle('')
            setContent('')
          }}
        >
          {messages.common.chooseFiles}
        </button>
      </div>
    </div>
  )
}
