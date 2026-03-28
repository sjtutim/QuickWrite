export function MaterialUploadDialog() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h3 className="text-lg font-semibold text-stone-900">Import Material</h3>
      <p className="mt-2 text-sm text-stone-600">Import PDF, Word, and image files into the reference library.</p>
      <button
        type="button"
        className="mt-4 inline-flex rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white"
      >
        Choose Files
      </button>
    </div>
  )
}
