import type { Material } from '../../features/materials/types'
import { useMessages } from '../../i18n/use-locale'

type MaterialListProps = {
  materials: Material[]
}

export function MaterialList({ materials }: MaterialListProps) {
  const messages = useMessages()

  if (materials.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-sm text-stone-500">
        {messages.pages.materials.empty}
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {materials.map((material) => (
        <article key={material.id} className="rounded-2xl border border-stone-200 bg-stone-50 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-stone-900">{material.title}</h3>
            <span className="rounded-full bg-white px-3 py-1 text-xs text-stone-700">
              {messages.materialStatus[material.extractionStatus] ?? material.extractionStatus}
            </span>
          </div>
          {material.errorMessage ? (
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-sm text-red-600">{material.errorMessage}</p>
              {material.extractionStatus === 'failed' ? (
                <button
                  type="button"
                  className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-medium text-stone-700"
                >
                  {messages.common.retry}
                </button>
              ) : null}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  )
}
