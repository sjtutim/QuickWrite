import type { Category } from '../../features/categories/api'
import { useMessages } from '../../i18n/use-locale'

type CategorySelectProps = {
  categories: Category[]
  value: string | null
  onChange: (nextValue: string | null) => void
  ariaLabel?: string
}

export function CategorySelect({ categories, value, onChange, ariaLabel }: CategorySelectProps) {
  const messages = useMessages()

  return (
    <select
      aria-label={ariaLabel ?? messages.common.category}
      className="rounded-xl border border-stone-300 px-3 py-2"
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value || null)}
    >
      <option value="">{messages.common.noCategory}</option>
      {categories.map((category) => (
        <option key={category.id} value={category.id}>
          {category.label}
        </option>
      ))}
    </select>
  )
}
