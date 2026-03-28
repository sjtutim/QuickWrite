const navItems = ['Projects', 'Materials', 'Templates', 'Styles']

export function AppShell() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">QuickWrite</p>
            <h1 className="text-3xl font-semibold">Local AI-assisted writing workspace</h1>
          </div>
        </header>
        <nav aria-label="Primary" className="mb-10 flex gap-3">
          {navItems.map((item) => (
            <a
              key={item}
              href="/"
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium"
            >
              {item}
            </a>
          ))}
        </nav>
        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold">Workspace Overview</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
            Manage projects, organize source materials, and write with local-first tooling.
          </p>
        </section>
      </div>
    </main>
  )
}
