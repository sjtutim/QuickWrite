import type { Category } from '../../features/categories/api'

type CategorySelectProps = {
  categories: Category[]
  value: string | null
  onChange: (nextValue: string | null) => void
}

export function CategorySelect({ categories, value, onChange }: CategorySelectProps) {
  return (
    <select
      aria-label="Category"
      className="rounded-xl border border-stone-300 px-3 py-2"
      value={value ?? ''}
      onChange={(event) => onChange(event.target.value || null)}
    >
      <option value="">No category</option>
      {categories.map((category) => (
        <option key={category.id} value={category.id}>
          {category.label}
        </option>
      ))}
    </select>
  )
}
