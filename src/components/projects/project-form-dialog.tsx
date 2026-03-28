type ProjectFormDialogProps = {
  open?: boolean
}

export function ProjectFormDialog({ open = true }: ProjectFormDialogProps) {
  if (!open) {
    return null
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">New Project</h3>
      <form className="mt-4 grid gap-4">
        <label className="grid gap-2 text-sm text-stone-700">
          Project Name
          <input className="rounded-xl border border-stone-300 px-3 py-2" name="name" />
        </label>
        <label className="grid gap-2 text-sm text-stone-700">
          Description
          <textarea className="min-h-24 rounded-xl border border-stone-300 px-3 py-2" name="description" />
        </label>
        <button
          type="button"
          className="inline-flex w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
        >
          Create
        </button>
      </form>
    </div>
  )
}
