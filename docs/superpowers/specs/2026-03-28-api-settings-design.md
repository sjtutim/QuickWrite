# API 设置功能设计文档

**日期：** 2026-03-28
**状态：** 已批准

## 背景

QuickWrite 需要调用 OpenAI 兼容的 API 来支持素材文字提取（OCR）和 AI 写作助手功能。目前后端 `AppConfig` 中的 API 配置是硬编码的，用户无法在界面中配置。需要新增设置页面，让用户可以填写并持久化 API 配置。

## 目标

- 提供设置页面，允许用户配置 OpenAI 兼容 API 的 Base URL、API Key 和模型名
- 配置持久化到 SQLite 数据库
- OCR 服务和 AI 写作助手共用同一套 API 配置

## 设计

### 1. 数据库：新增文件路径连接函数

当前 `src-tauri/src/db/connection.rs` 只有 `open_in_memory_database()`，用于测试，重启后数据丢失。

**在 `connection.rs` 中新增**（保留原有函数，测试继续使用 `open_in_memory_database`）：

```rust
use std::path::Path;

pub fn open_database(path: &Path) -> Result<Connection> {
    Connection::open(path)
}
```

### 2. Tauri 状态管理（DB 连接）

在 `lib.rs` 中定义托管状态类型，并在 `.setup()` 中初始化：

```rust
use std::sync::Mutex;
use tauri::Manager;  // 必须 use，才能调用 app.path() 和 app.manage()
use rusqlite::Connection;
use crate::db::{connection::open_database, schema::run_migrations};

pub struct DbState(pub Mutex<Connection>);  // 必须 pub，commands/settings.rs 通过 crate::DbState 引用
```

现有 `lib.rs` 的 builder 链为：

```rust
tauri::Builder::default()
    .plugin(tauri_plugin_log::Builder::default().build())
    .run(tauri::generate_context!())
    .expect("failed to run QuickWrite application");
```

修改后，在 `.plugin(...)` 之后、`.run(...)` 之前插入 `.setup()` 和 `.invoke_handler()`：

```rust
tauri::Builder::default()
    .plugin(tauri_plugin_log::Builder::default().build())
    .setup(|app| {
        let data_dir = app.path().app_data_dir().unwrap();
        std::fs::create_dir_all(&data_dir).unwrap();
        let db_path = data_dir.join("quickwrite.db");
        let conn = open_database(&db_path).unwrap();
        run_migrations(&conn).unwrap();   // 复用已有的 run_migrations
        app.manage(DbState(Mutex::new(conn)));
        Ok(())
    })
    .invoke_handler(tauri::generate_handler![
        commands::settings::get_api_config,
        commands::settings::save_api_config,
    ])
    .run(tauri::generate_context!())
    .expect("failed to run QuickWrite application");
```

> 注意：其他现有 command stub（projects、categories 等）尚未接入数据库，暂不在 `.invoke_handler` 中注册。这些 stub 的 service 层目前通过 `&Connection` 传参，未来接入时需通过 `state.0.lock()` 获取守卫并传入，本次不处理。

### 3. 数据库 Schema

在 `src-tauri/src/db/schema.rs` 的 `run_migrations` 函数中，在已有建表 SQL 末尾追加 `api_config` 表：

```sql
CREATE TABLE IF NOT EXISTS api_config (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    base_url TEXT NOT NULL DEFAULT '',
    api_key  TEXT NOT NULL DEFAULT '',
    model    TEXT NOT NULL DEFAULT ''
);
```

约束 `CHECK (id = 1)` 保证表中始终只有一行配置。读取用 SELECT，保存用 INSERT OR REPLACE。

### 4. Rust 后端 Commands

**新文件：** `src-tauri/src/commands/settings.rs`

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
    // lock state.0, SELECT from api_config WHERE id = 1
    // 若无记录，返回 ApiConfig { base_url: "", api_key: "", model: "" }
}

#[tauri::command]
pub fn save_api_config(config: ApiConfig, state: State<DbState>) -> Result<(), String> {
    // lock state.0, INSERT OR REPLACE INTO api_config (id, base_url, api_key, model) VALUES (1, ...)
}
```

`serde` 已是 Tauri 项目的必要依赖，无需额外添加到 `Cargo.toml`。

**模块注册：** 在 `src-tauri/src/commands/mod.rs` 新增 `pub mod settings;`

`lib.rs` 中通过 `commands::settings::*` 路径访问，无需额外 `use` 导入（`pub mod commands;` 已存在）。

### 5. 前端路由

在 `src/router/index.tsx` 新增子路由（`path` 使用相对路径，与现有路由保持一致）：

```tsx
{
  path: 'settings',
  element: <SettingsPage />,
}
```

### 6. 前端 app-shell 更新

将 `src/layouts/app-shell.tsx` 中的设置项加入 `navItems` 数组，删除底部的独立 `<button>`：

```tsx
{
  label: messages.common.settings,  // 复用已有的 common.settings，无需新增导航 i18n key
  to: '/settings',                  // NavLink to 使用绝对路径，与其他 navItems 一致
  icon: Settings
}
```

这样设置项可自动获得与其他导航项相同的 active 高亮样式（`isActive` className 回调），无需单独处理。

### 7. 前端设置页面

**新文件：** `src/pages/settings-page.tsx`

页面结构：

- 页面标题：`messages.pages.settings.title`
- 区块标题：`messages.pages.settings.apiSettings`
- 三个输入字段：
  - **Base URL**：文本输入，placeholder 为 `https://api.openai.com/v1`
  - **API Key**：密码输入，默认 `type="password"`，可点击眼睛图标切换明文/密文
  - **模型**：文本输入，placeholder 为 `gpt-4o`
- 保存按钮（`messages.pages.settings.save`）：调用 `save_api_config` command

**交互逻辑：**

- 页面挂载时调用 `get_api_config`，期间显示加载状态（`messages.pages.settings.loading`）
- 若 IPC 调用失败则显示错误提示（`messages.pages.settings.loadFailed`），表单禁用
- 加载成功后用返回值填充表单初始值
- 点击保存后显示内联提示（成功 `saveSuccess` / 失败 `saveFailed`），3 秒后自动消失

### 8. 国际化

在 `src/i18n/messages.ts` 中，为 `zh-CN` 和 `en-US` 两个 locale 各新增 `pages.settings` 子对象，并同步更新 `Messages` 类型定义（类型 shape 与值对象完全一致）：

```typescript
// 类型定义（Messages 接口中 pages 部分新增）：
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

// zh-CN 值：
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
}

// en-US 值：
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
}
```

> 导航标签继续使用已有的 `common.settings`，不在 `pages.settings` 中重复。

## 不在范围内

- 分别为 OCR 和写作助手配置不同的 API
- 超时、重试等高级参数配置
- API 连通性测试按钮
- 将 `AppConfig` 改为从数据库读取（后续迭代）
- 其他现有 command stub（projects、categories 等）接入数据库

## 文件变更清单

| 文件 | 操作 |
|------|------|
| `src-tauri/src/db/connection.rs` | 新增 `open_database(path)` 函数；保留 `open_in_memory_database()` 供测试使用 |
| `src-tauri/src/db/schema.rs` | 在 `run_migrations` 末尾追加 `api_config` 表 |
| `src-tauri/src/commands/settings.rs` | 新建，包含 `ApiConfig`、`get_api_config`、`save_api_config` |
| `src-tauri/src/commands/mod.rs` | 新增 `pub mod settings;` |
| `src-tauri/src/lib.rs` | 新增 `DbState` 结构体；`use tauri::Manager;`；`.setup()` 初始化 DB；`.invoke_handler()` 注册两个新 command |
| `src/pages/settings-page.tsx` | 新建设置页面 |
| `src/router/index.tsx` | 新增 `path: 'settings'` 子路由 |
| `src/layouts/app-shell.tsx` | 设置项加入 `navItems` 数组，删除原独立 `<button>` |
| `src/i18n/messages.ts` | 新增 `pages.settings` 命名空间（zh-CN + en-US）及类型定义 |
