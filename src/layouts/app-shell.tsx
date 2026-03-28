import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { label: 'Projects', to: '/' },
  { label: 'Materials', to: '/materials' },
  { label: 'Templates', to: '/templates' },
  { label: 'Styles', to: '/styles' },
]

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
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full border px-4 py-2 text-sm font-medium ${
                  isActive
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-300 bg-white text-stone-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Outlet />
      </div>
    </main>
  )
}
