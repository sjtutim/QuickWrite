# API Settings Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Settings page where users can configure an OpenAI-compatible API (Base URL, API Key, Model), persisted to a file-based SQLite database.

**Architecture:** Rust backend stores config in a `api_config` SQLite table via Tauri managed state (`DbState`). Two Tauri commands (`get_api_config`, `save_api_config`) expose read/write. A React settings page calls these commands on mount and save.

**Tech Stack:** Rust + Tauri v2 + rusqlite + React + TypeScript + Tailwind CSS

---

## File Map

| File | Change |
|------|--------|
| `src-tauri/src/db/connection.rs` | Add `open_database(path)`, keep `open_in_memory_database()` |
| `src-tauri/src/db/schema.rs` | Append `api_config` table to `run_migrations` |
| `src-tauri/src/commands/settings.rs` | New file: `ApiConfig`, `get_api_config`, `save_api_config` |
| `src-tauri/src/commands/mod.rs` | Add `pub mod settings;` |
| `src-tauri/src/lib.rs` | Add `DbState`, `use tauri::Manager`, `.setup()`, `.invoke_handler()` |
| `src/i18n/messages.ts` | Add `pages.settings` to type + both locales |
| `src/router/index.tsx` | Add `path: 'settings'` child route |
| `src/layouts/app-shell.tsx` | Move settings into `navItems`, remove standalone button |
| `src/pages/settings-page.tsx` | New file: settings form page |
| `src-tauri/tests/schema_migrations.rs` | Add assertion for `api_config` table |

---

### Task 1: Add `api_config` table to schema

**Files:**
- Modify: `src-tauri/src/db/schema.rs`
- Test: `src-tauri/tests/schema_migrations.rs`

- [ ] **Step 1: Write the failing test**

  Open `src-tauri/tests/schema_migrations.rs` and add one assertion to the existing test:

  ```rust
  #[test]
  fn migrations_create_projects_and_material_fts_tables() {
      let conn = open_in_memory_database().expect("open in-memory database");
      run_migrations(&conn).expect("run migrations");

      assert!(table_exists(&conn, "projects"));
      assert!(table_exists(&conn, "materials"));
      assert!(table_exists(&conn, "material_contents"));
      assert!(table_exists(&conn, "material_content_fts"));
      assert!(table_exists(&conn, "api_config")); // NEW
  }
  ```

- [ ] **Step 2: Run the test to verify it fails**

  ```bash
  cd src-tauri && cargo test schema_migrations -- --nocapture
  ```

  Expected: FAIL — `api_config` table does not exist.

- [ ] **Step 3: Add `api_config` table to `run_migrations`**

  In `src-tauri/src/db/schema.rs`, append inside the `execute_batch` string, just before the closing `"`:

  ```sql
          CREATE TABLE IF NOT EXISTS api_config (
              id INTEGER PRIMARY KEY CHECK (id = 1),
              base_url TEXT NOT NULL DEFAULT '',
              api_key  TEXT NOT NULL DEFAULT '',
              model    TEXT NOT NULL DEFAULT ''
          );
  ```

  The final few lines of the string should look like:

  ```rust
          CREATE TABLE IF NOT EXISTS material_content_fts USING fts5(
              material_id UNINDEXED,
              plain_text
          );

          CREATE TABLE IF NOT EXISTS api_config (
              id INTEGER PRIMARY KEY CHECK (id = 1),
              base_url TEXT NOT NULL DEFAULT '',
              api_key  TEXT NOT NULL DEFAULT '',
              model    TEXT NOT NULL DEFAULT ''
          );
          ",
  ```

- [ ] **Step 4: Run the test to verify it passes**

  ```bash
  cd src-tauri && cargo test schema_migrations -- --nocapture
  ```

  Expected: PASS

- [ ] **Step 5: Commit**

  ```bash
  git add src-tauri/src/db/schema.rs src-tauri/tests/schema_migrations.rs
  git commit -m "feat: add api_config table to schema migrations"
  ```

---

### Task 2: Add file-based database connection function

**Files:**
- Modify: `src-tauri/src/db/connection.rs`

- [ ] **Step 1: Add `open_database` function**

  The current file contains only `open_in_memory_database`. Add `open_database` below it (keep the original function intact — tests depend on it):

  ```rust
  use rusqlite::{Connection, Result};
  use std::path::Path;

  pub fn open_in_memory_database() -> Result<Connection> {
      Connection::open_in_memory()
  }

  pub fn open_database(path: &Path) -> Result<Connection> {
      Connection::open(path)
  }
  ```

- [ ] **Step 2: Verify compilation**

  ```bash
  cd src-tauri && cargo check
  ```

  Expected: no errors.

- [ ] **Step 3: Run all existing tests to confirm nothing broke**

  ```bash
  cd src-tauri && cargo test
  ```

  Expected: all tests pass (no test uses `open_database` yet, but no test should break).

- [ ] **Step 4: Commit**

  ```bash
  git add src-tauri/src/db/connection.rs
  git commit -m "feat: add file-based open_database to connection module"
  ```

---

### Task 3: Add `DbState` and wire up Tauri setup

**Files:**
- Modify: `src-tauri/src/lib.rs`

- [ ] **Step 1: Rewrite `lib.rs`**

  The current content is:

  ```rust
  pub mod config;
  pub mod commands;
  pub mod db;
  pub mod domain;
  pub mod services;
  pub mod tasks;
  pub mod tests;

  pub fn run() {
      tauri::Builder::default()
          .plugin(tauri_plugin_log::Builder::default().build())
          .run(tauri::generate_context!())
          .expect("failed to run QuickWrite application");
  }
  ```

  Replace with:

  ```rust
  pub mod config;
  pub mod commands;
  pub mod db;
  pub mod domain;
  pub mod services;
  pub mod tasks;
  pub mod tests;

  use std::sync::Mutex;
  use tauri::Manager;

  pub struct DbState(pub Mutex<rusqlite::Connection>);

  pub fn run() {
      tauri::Builder::default()
          .plugin(tauri_plugin_log::Builder::default().build())
          .setup(|app| {
              let data_dir = app.path().app_data_dir()?;
              std::fs::create_dir_all(&data_dir)?;
              let db_path = data_dir.join("quickwrite.db");
              let conn = db::connection::open_database(&db_path)
                  .map_err(|e| e.to_string())?;
              db::schema::run_migrations(&conn)
                  .map_err(|e| e.to_string())?;
              app.manage(DbState(Mutex::new(conn)));
              Ok(())
          })
          .invoke_handler(tauri::generate_handler![
              commands::settings::get_api_config,
              commands::settings::save_api_config,
          ])
          .run(tauri::generate_context!())
          .expect("failed to run QuickWrite application");
  }
  ```

- [ ] **Step 2: Verify compilation**

  ```bash
  cd src-tauri && cargo check
  ```

  Expected: no errors. (commands::settings does not exist yet — this will fail; that's expected. If it fails only on `commands::settings`, proceed to Task 4.)

  > Note: If cargo check fails only because `commands::settings` doesn't exist yet, that's fine — skip to Task 4.

- [ ] **Step 3: Commit**

  ```bash
  git add src-tauri/src/lib.rs
  git commit -m "feat: add DbState and Tauri setup with file-based SQLite"
  ```

---

### Task 4: Implement settings commands

**Files:**
- Create: `src-tauri/src/commands/settings.rs`
- Modify: `src-tauri/src/commands/mod.rs`

- [ ] **Step 1: Register the module**

  In `src-tauri/src/commands/mod.rs`, add `pub mod settings;`:

  ```rust
  pub mod categories;
  pub mod projects;
  pub mod settings;
  pub mod styles;
  pub mod templates;
  ```

- [ ] **Step 2: Create `settings.rs`**

  Create `src-tauri/src/commands/settings.rs` with this content:

  ```rust
  use serde::{Deserialize, Serialize};
  use tauri::State;

  use crate::DbState;

  #[derive(Serialize, Deserialize)]
  pub struct ApiConfig {
      pub base_url: String,
      pub api_key: String,
      pub model: String,
  }

  #[tauri::command]
  pub fn get_api_config(state: State<DbState>) -> Result<ApiConfig, String> {
      let conn = state.0.lock().map_err(|e| e.to_string())?;
      let result = conn.query_row(
          "SELECT base_url, api_key, model FROM api_config WHERE id = 1",
          [],
          |row| {
              Ok(ApiConfig {
                  base_url: row.get(0)?,
                  api_key: row.get(1)?,
                  model: row.get(2)?,
              })
          },
      );
      match result {
          Ok(config) => Ok(config),
          Err(rusqlite::Error::QueryReturnedNoRows) => Ok(ApiConfig {
              base_url: String::new(),
              api_key: String::new(),
              model: String::new(),
          }),
          Err(e) => Err(e.to_string()),
      }
  }

  #[tauri::command]
  pub fn save_api_config(config: ApiConfig, state: State<DbState>) -> Result<(), String> {
      let conn = state.0.lock().map_err(|e| e.to_string())?;
      conn.execute(
          "INSERT OR REPLACE INTO api_config (id, base_url, api_key, model) VALUES (1, ?1, ?2, ?3)",
          rusqlite::params![config.base_url, config.api_key, config.model],
      )
      .map_err(|e| e.to_string())?;
      Ok(())
  }
  ```

- [ ] **Step 3: Verify compilation**

  ```bash
  cd src-tauri && cargo check
  ```

  Expected: no errors.

- [ ] **Step 4: Run all existing tests**

  ```bash
  cd src-tauri && cargo test
  ```

  Expected: all tests pass.

- [ ] **Step 5: Commit**

  ```bash
  git add src-tauri/src/commands/settings.rs src-tauri/src/commands/mod.rs
  git commit -m "feat: add get_api_config and save_api_config Tauri commands"
  ```

---

### Task 5: Add i18n messages for settings page

**Files:**
- Modify: `src/i18n/messages.ts`

- [ ] **Step 1: Update `Messages` type**

  In `src/i18n/messages.ts`, add `settings` to the `pages` type block. The `pages` section currently ends with `workspace: { ... }`. Add after it:

  ```typescript
  pages: {
    // ... existing fields ...
    workspace: {
      eyebrow: string
      title: string
      styleGuidance: string
      referenceMaterials: string
      sampleEditorHtml: string
      sampleStyleTitle: string
      sampleStyleGuidance: string
      sampleSearchSnippet: string
    }
    settings: {
      title: string
      apiSettings: string
      baseUrl: string
      apiKey: string
      model: string
      save: string
      saveSuccess: string
      saveFailed: string
      loading: string
      loadFailed: string
    }
  }
  ```

- [ ] **Step 2: Add zh-CN values**

  In the `'zh-CN'` locale object, after the `workspace: { ... }` block inside `pages`, add:

  ```typescript
  settings: {
    title: '设置',
    apiSettings: 'API 配置',
    baseUrl: 'Base URL',
    apiKey: 'API Key',
    model: '模型',
    save: '保存',
    saveSuccess: '保存成功',
    saveFailed: '保存失败',
    loading: '加载中...',
    loadFailed: '加载配置失败',
  },
  ```

- [ ] **Step 3: Add en-US values**

  In the `'en-US'` locale object, after the `workspace: { ... }` block inside `pages`, add:

  ```typescript
  settings: {
    title: 'Settings',
    apiSettings: 'API Configuration',
    baseUrl: 'Base URL',
    apiKey: 'API Key',
    model: 'Model',
    save: 'Save',
    saveSuccess: 'Saved successfully',
    saveFailed: 'Save failed',
    loading: 'Loading...',
    loadFailed: 'Failed to load configuration',
  },
  ```

- [ ] **Step 4: Verify TypeScript compilation**

  ```bash
  pnpm tsc --noEmit
  ```

  Expected: no errors.

- [ ] **Step 5: Commit**

  ```bash
  git add src/i18n/messages.ts
  git commit -m "feat: add pages.settings i18n messages"
  ```

---

### Task 6: Add settings route and update navigation

**Files:**
- Modify: `src/router/index.tsx`
- Modify: `src/layouts/app-shell.tsx`

- [ ] **Step 1: Add route in `router/index.tsx`**

  Import `SettingsPage` at the top alongside other page imports:

  ```typescript
  import { SettingsPage } from '../pages/settings-page'
  ```

  Add the route inside the `children` array, after the `workspace/:projectId` entry:

  ```tsx
  {
    path: 'settings',
    element: <SettingsPage />,
  },
  ```

- [ ] **Step 2: Update `app-shell.tsx` navItems**

  In `src/layouts/app-shell.tsx`, the `navItems` array currently has 4 entries (projects, materials, templates, styles). Add settings as the 5th:

  ```tsx
  const navItems = [
    { label: messages.nav.projects,  to: '/',          icon: FolderOpen },
    { label: messages.nav.materials, to: '/materials', icon: Library    },
    { label: messages.nav.templates, to: '/templates', icon: FileText   },
    { label: messages.nav.styles,    to: '/styles',    icon: Palette    },
    { label: messages.common.settings, to: '/settings', icon: Settings  },
  ]
  ```

  Then delete the standalone `<button>` in the bottom `<div className="p-3 border-t ...">` section. The section currently contains:

  ```tsx
  <div className="p-3 border-t border-border space-y-1">
    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
      <Settings className="w-4 h-4" />
      {messages.common.settings}
    </button>
  </div>
  ```

  Remove the entire `<div className="p-3 border-t border-border space-y-1">` block.

- [ ] **Step 3: Verify TypeScript compilation**

  ```bash
  pnpm tsc --noEmit
  ```

  Expected: error about `SettingsPage` not found (the file doesn't exist yet). That's expected — proceed to Task 7.

  > If you see only the SettingsPage import error, the route and nav changes are correct.

- [ ] **Step 4: Commit**

  ```bash
  git add src/router/index.tsx src/layouts/app-shell.tsx
  git commit -m "feat: add /settings route and nav entry"
  ```

---

### Task 7: Build the settings page

**Files:**
- Create: `src/pages/settings-page.tsx`

- [ ] **Step 1: Create `settings-page.tsx`**

  ```tsx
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
  ```

- [ ] **Step 2: Verify TypeScript compilation**

  ```bash
  pnpm tsc --noEmit
  ```

  Expected: no errors.

- [ ] **Step 3: Run frontend tests to confirm nothing broke**

  ```bash
  pnpm test --run
  ```

  Expected: all existing tests pass (no tests for settings page yet — that's fine).

- [ ] **Step 4: Commit**

  ```bash
  git add src/pages/settings-page.tsx
  git commit -m "feat: add settings page with API configuration form"
  ```

---

### Task 8: Smoke test the full flow

- [ ] **Step 1: Build and run the app**

  ```bash
  pnpm tauri dev
  ```

- [ ] **Step 2: Verify navigation**

  - Settings icon should appear in the left sidebar nav
  - Clicking it should navigate to `/settings`
  - It should show active highlight when on the settings page

- [ ] **Step 3: Verify form load**

  - Page should show the form (not loading spinner) after a moment
  - All three fields should be empty on first run

- [ ] **Step 4: Verify save and reload**

  - Fill in Base URL, API Key, and Model
  - Click Save — should see "保存成功" toast
  - Navigate away and back to Settings — values should persist

- [ ] **Step 5: Verify API Key masking**

  - API Key field should show dots by default
  - Clicking the eye icon should toggle to plaintext and back
