import { useState, useEffect } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { Eye, EyeOff } from 'lucide-react'
import { useMessages } from '../i18n/use-locale'

interface ApiConfig {
  base_url: string
  api_key: string
  model: string
}

export function SettingsPage() {
  const messages = useMessages()
  const m = messages.pages.settings

  const [config, setConfig] = useState<ApiConfig>({ base_url: '', api_key: '', model: '' })
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [showKey, setShowKey] = useState(false)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)

  useEffect(() => {
    invoke<ApiConfig>('get_api_config')
      .then((data) => {
        setConfig(data)
        setLoading(false)
      })
      .catch(() => {
        setLoadError(true)
        setLoading(false)
      })
  }, [])

  function showToast(type: 'success' | 'error', message: string) {
    setToast({ type, message })
    setTimeout(() => setToast(null), 3000)
  }

  async function handleSave() {
    try {
      await invoke('save_api_config', { config })
      showToast('success', m.saveSuccess)
    } catch {
      showToast('error', m.saveFailed)
    }
  }

  return (
    <div className="p-8 max-w-xl">
      <h1 className="text-xl font-semibold text-foreground mb-6">{m.title}</h1>

      <section>
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
          {m.apiSettings}
        </h2>

        {loading ? (
          <p className="text-sm text-muted-foreground">{m.loading}</p>
        ) : loadError ? (
          <p className="text-sm text-destructive">{m.loadFailed}</p>
        ) : (
          <div className="space-y-4">
            {/* Base URL */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {m.baseUrl}
              </label>
              <input
                type="text"
                value={config.base_url}
                onChange={(e) => setConfig({ ...config, base_url: e.target.value })}
                placeholder="https://api.openai.com/v1"
                className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
              />
            </div>

            {/* API Key */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {m.apiKey}
              </label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={config.api_key}
                  onChange={(e) => setConfig({ ...config, api_key: e.target.value })}
                  placeholder="sk-..."
                  className="w-full px-3 py-2 pr-10 text-sm border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                {m.model}
              </label>
              <input
                type="text"
                value={config.model}
                onChange={(e) => setConfig({ ...config, model: e.target.value })}
                placeholder="gpt-4o"
                className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
              />
            </div>

            {/* Save button + toast */}
            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors"
              >
                {m.save}
              </button>
              {toast && (
                <span
                  className={`text-sm ${
                    toast.type === 'success' ? 'text-green-600' : 'text-destructive'
                  }`}
                >
                  {toast.message}
                </span>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
