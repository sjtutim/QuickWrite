import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useMessages } from '../i18n/use-locale'
import {
  FolderOpen,
  Library,
  FileText,
  Palette,
  Settings,
  Plus,
  Search,
  Bell
} from 'lucide-react'
import { useState } from 'react'
import { LanguageSwitcher } from '../components/shared/language-switcher'

export function AppShell() {
  const messages = useMessages()
  const location = useLocation()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  
  const navItems = [
    {
      label: messages.nav.projects,
      to: '/',
      icon: FolderOpen
    },
    {
      label: messages.nav.materials,
      to: '/materials',
      icon: Library
    },
    {
      label: messages.nav.templates,
      to: '/templates',
      icon: FileText
    },
    {
      label: messages.nav.styles,
      to: '/styles',
      icon: Palette
    },
  ]

  const isWorkspace = location.pathname.startsWith('/workspace')

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar - Navigation */}
      <aside className="w-60 flex-shrink-0 border-r border-border bg-card flex flex-col">
        {/* Logo */}
        <div className="h-14 flex items-center px-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-foreground rounded-lg flex items-center justify-center">
              <span className="text-background text-sm font-bold">Q</span>
            </div>
            <span className="font-semibold text-foreground">{messages.appName}</span>
          </div>
        </div>
        
        {/* New Button */}
        <div className="p-3">
          <button className="w-full flex items-center justify-center gap-2 bg-foreground text-background rounded-lg px-4 py-2 text-sm font-medium hover:bg-foreground/90 transition-colors">
            <Plus className="w-4 h-4" />
            {messages.common.newProject}
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-2 py-2 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                    isActive
                      ? 'bg-foreground text-background font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom - Settings */}
        <div className="p-3 border-t border-border">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150 ${
                isActive
                  ? 'bg-foreground text-background font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`
            }
          >
            <Settings className="w-4 h-4" />
            {messages.common.settings}
          </NavLink>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-card/50">
          <div className="flex items-center gap-4">
            {/* Breadcrumb or Title */}
            <h1 className="font-medium text-foreground">
              {isWorkspace ? messages.pages.workspace.title : messages.shellTitle}
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted rounded-lg hover:text-foreground transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="text-xs">{messages.common.search}</span>
              <kbd className="hidden sm:inline-flex px-1.5 py-0.5 text-[10px] bg-background rounded border">
                ⌘K
              </kbd>
            </button>

            {/* Notifications */}
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
            </button>
          </div>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
