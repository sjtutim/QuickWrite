import { useState } from 'react'

type RichTextEditorProps = {
  initialHtml: string
  onChange: (html: string) => void
}

export function RichTextEditor({ initialHtml, onChange }: RichTextEditorProps) {
  const [html, setHtml] = useState(initialHtml)

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <div
        aria-label="Rich text editor"
        className="min-h-64 rounded-2xl border border-stone-200 px-4 py-3 outline-none"
        contentEditable
        suppressContentEditableWarning
        onInput={(event) => {
          const nextHtml = event.currentTarget.innerHTML
          setHtml(nextHtml)
          onChange(nextHtml)
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
