# API 设置功能设计文档

**日期：** 2026-03-28
**状态：** 已批准

## 背景

快写 需要调用 OpenAI 兼容的 API 来支持素材文字提取（OCR）和 AI 写作助手功能。目前后端 `AppConfig` 中的 API 配置是硬编码的，用户无法在界面中配置。需要新增设置页面，让用户可以填写并持久化 API 配置。

## 目标

- 提供设置页面，允许用户配置 OpenAI 兼容 API 的 Base URL、API Key 和模型名
- 配置持久化到 SQLite 数据库
- OCR 服务和 AI 写作助手共用同一套 API 配置

## 设计

### 1. 数据库 Schema

在 `src-tauri/src/db/schema.rs` 新增 `api_config` 表：

```sql
CREATE TABLE IF NOT EXISTS api_config (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    base_url TEXT NOT NULL DEFAULT '',
    api_key  TEXT NOT NULL DEFAULT '',
    model    TEXT NOT NULL DEFAULT ''
);
```

约束 `CHECK (id = 1)` 保证表中始终只有一行配置。读取用 SELECT，保存用 INSERT OR REPLACE。

### 2. Rust 后端

**新文件：** `src-tauri/src/commands/settings.rs`

新增数据结构：

```rust
#[derive(Serialize, Deserialize)]
pub struct ApiConfig {
    pub base_url: String,
    pub api_key: String,
    pub model: String,
}
```

新增两个 Tauri command：

- `get_api_config() -> Result<ApiConfig, String>`：从 `api_config` 表读取配置，若表为空则返回默认空值（三个字段均为空字符串）。
- `save_api_config(config: ApiConfig) -> Result<(), String>`：使用 INSERT OR REPLACE 写入配置。

**模块注册：**

1. 在 `src-tauri/src/commands/mod.rs` 新增 `pub mod settings;`
2. 在 `src-tauri/src/lib.rs` 中，`.invoke_handler()` 目前尚未添加，需作为新增调用加入 Tauri builder 链：`.invoke_handler(tauri::generate_handler![settings::get_api_config, settings::save_api_config, ...])`

**AppConfig 关系：**

`get_api_config` 和 `save_api_config` 直接操作数据库，不经过 `AppConfig`。现有的 `AppConfig` 结构体（硬编码默认值）暂时保留，OCR service 可在后续迭代中改为调用 `get_api_config` 获取运行时配置，不在本次范围内。

### 3. 前端路由

在 `src/router/index.tsx` 新增路由 `/settings`，对应页面组件 `src/pages/settings-page.tsx`。

更新 `src/layouts/app-shell.tsx`，将左侧边栏的设置图标由 `<button>` 替换为 `<NavLink to="/settings">`，与其他导航项保持一致。

### 4. 前端设置页面

**新文件：** `src/pages/settings-page.tsx`

页面结构：

- 页面标题："设置"
- 区块标题："API 配置"
- 三个输入字段：
  - **Base URL**：文本输入，placeholder 为 `https://api.openai.com/v1`
  - **API Key**：密码输入，可切换明文/密文显示
  - **模型**：文本输入，placeholder 为 `gpt-4o`
- 保存按钮：调用 `save_api_config` command，显示成功或失败提示

**交互逻辑：**

- 页面挂载时调用 `get_api_config`，期间显示加载状态；若 IPC 调用失败则显示错误提示，表单禁用
- 加载成功后用返回值填充表单初始值
- 点击保存后显示内联提示（成功/失败），3 秒后自动消失

### 5. 国际化

在 `src/i18n/messages.ts` 中，遵循现有 `pages.*` 命名空间规范，新增 `pages.settings` 子对象，包含以下字段：

```typescript
settings: {
  title: '设置' / 'Settings',
  apiSettings: 'API 配置' / 'API Configuration',
  baseUrl: 'Base URL' / 'Base URL',
  apiKey: 'API Key' / 'API Key',
  model: '模型' / 'Model',
  saveSuccess: '保存成功' / 'Saved successfully',
  saveFailed: '保存失败' / 'Save failed',
  loading: '加载中...' / 'Loading...',
  loadFailed: '加载配置失败' / 'Failed to load configuration',
}
```

`Messages` 类型定义需同步更新。

## 不在范围内

- 分别为 OCR 和写作助手配置不同的 API
- 超时、重试等高级参数配置
- API 连通性测试按钮
- 将 `AppConfig` 改为从数据库读取（后续迭代）

## 文件变更清单

| 文件 | 操作 |
|------|------|
| `src-tauri/src/db/schema.rs` | 新增 `api_config` 表 |
| `src-tauri/src/commands/settings.rs` | 新建，包含 `ApiConfig`、`get_api_config`、`save_api_config` |
| `src-tauri/src/commands/mod.rs` | 新增 `pub mod settings;` |
| `src-tauri/src/lib.rs` | 新增 `.invoke_handler()` 调用，注册两个新 command |
| `src/pages/settings-page.tsx` | 新建设置页面 |
| `src/router/index.tsx` | 新增 `/settings` 路由 |
| `src/layouts/app-shell.tsx` | 设置按钮由 `<button>` 替换为 `<NavLink to="/settings">` |
| `src/i18n/messages.ts` | 新增 `pages.settings` 命名空间及类型定义 |
