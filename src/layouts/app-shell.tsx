import { NavLink, Outlet } from 'react-router-dom'
import { useMessages } from '../i18n/use-locale'

export function AppShell() {
  const messages = useMessages()
  const navItems = [
    { label: messages.nav.projects, to: '/' },
    { label: messages.nav.materials, to: '/materials' },
    { label: messages.nav.templates, to: '/templates' },
    { label: messages.nav.styles, to: '/styles' },
  ]

  return (
    <main className="min-h-screen bg-stone-100 text-stone-900">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">{messages.appName}</p>
            <h1 className="text-3xl font-semibold">{messages.shellTitle}</h1>
          </div>
        </header>
        <nav aria-label={messages.nav.primary} className="mb-10 flex gap-3">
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
