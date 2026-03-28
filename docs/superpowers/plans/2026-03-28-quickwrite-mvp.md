# 快写 MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local-first 快写 desktop MVP with project management, template and style libraries, material import for PDF/Word/image files, OCR/text extraction, full-text search, and a rich text writing workspace.

**Architecture:** Use a Tauri 2 desktop shell with a React frontend and Rust backend. Store metadata, documents, extracted content, and search indexes in SQLite while copying imported source files into app-managed local storage. Run file extraction and OCR asynchronously through Rust services so the UI remains responsive.

**Tech Stack:** React 18, TypeScript 5.6, Vite 6, React Router 6, Zustand 5, TanStack Query 5, Tailwind CSS 3.4, Radix UI, shadcn/ui, Tauri 2, Rust, SQLite via rusqlite, tokio, reqwest, pdf-extract, tauri-plugin-dialog, tauri-plugin-fs, tauri-plugin-store, tauri-plugin-log

---

## File Structure

Planned project layout for the MVP:

- `src/main.tsx`: frontend entry
- `src/App.tsx`: app shell and router host
- `src/router/index.tsx`: route definitions
- `src/layouts/app-shell.tsx`: desktop shell layout
- `src/pages/projects-page.tsx`: project list page
- `src/pages/project-workspace-page.tsx`: project writing workspace
- `src/pages/materials-page.tsx`: material library page
- `src/pages/templates-page.tsx`: template library page
- `src/pages/styles-page.tsx`: style library page
- `src/components/projects/project-list.tsx`: project list rendering
- `src/components/projects/project-form-dialog.tsx`: create/edit project dialog
- `src/components/materials/material-upload-dialog.tsx`: file import dialog
- `src/components/materials/material-list.tsx`: material list and status rendering
- `src/components/materials/material-search-panel.tsx`: keyword search UI
- `src/components/templates/template-list.tsx`: template list and CRUD UI
- `src/components/styles/style-list.tsx`: style list and CRUD UI
- `src/components/editor/rich-text-editor.tsx`: rich text editor wrapper
- `src/components/workspace/style-panel.tsx`: style guidance side panel
- `src/components/workspace/material-panel.tsx`: linked material and search side panel
- `src/features/projects/api.ts`: frontend project queries and mutations
- `src/features/materials/api.ts`: frontend material queries, import, retry, and search
- `src/features/templates/api.ts`: frontend template queries and mutations
- `src/features/styles/api.ts`: frontend style queries and mutations
- `src/features/workspace/api.ts`: frontend document load and save APIs
- `src/features/*/types.ts`: feature-level TypeScript types
- `src/store/ui-store.ts`: UI-level Zustand state
- `src/lib/tauri.ts`: typed Tauri invoke wrapper
- `src/lib/editor/`: editor schema and serialization helpers
- `src/test/`: frontend test helpers
- `src-tauri/src/main.rs`: Tauri startup and plugin registration
- `src-tauri/src/lib.rs`: command export module
- `src-tauri/src/commands/projects.rs`: Tauri project commands
- `src-tauri/src/commands/materials.rs`: Tauri material commands
- `src-tauri/src/commands/templates.rs`: Tauri template commands
- `src-tauri/src/commands/styles.rs`: Tauri style commands
- `src-tauri/src/commands/workspace.rs`: Tauri workspace commands
- `src-tauri/src/db/mod.rs`: database bootstrap
- `src-tauri/src/db/schema.rs`: schema migration runner
- `src-tauri/src/db/connection.rs`: SQLite connection management
- `src-tauri/src/db/repositories/projects.rs`: project persistence
- `src-tauri/src/db/repositories/materials.rs`: material persistence
- `src-tauri/src/db/repositories/templates.rs`: template persistence
- `src-tauri/src/db/repositories/styles.rs`: style persistence
- `src-tauri/src/db/repositories/documents.rs`: document persistence
- `src-tauri/src/db/repositories/search.rs`: full-text search queries
- `src-tauri/src/domain/projects.rs`: project domain types
- `src-tauri/src/domain/materials.rs`: material domain types
- `src-tauri/src/domain/templates.rs`: template domain types
- `src-tauri/src/domain/styles.rs`: style domain types
- `src-tauri/src/domain/workspace.rs`: document and workspace types
- `src-tauri/src/services/storage_service.rs`: app-managed file storage
- `src-tauri/src/services/import_service.rs`: file import orchestration
- `src-tauri/src/services/extraction_service.rs`: PDF/Word/image extraction orchestration
- `src-tauri/src/services/ocr_service.rs`: OCR API client
- `src-tauri/src/services/search_service.rs`: FTS indexing and search
- `src-tauri/src/services/workspace_service.rs`: workspace load/save orchestration
- `src-tauri/src/tasks/extraction_worker.rs`: async extraction queue
- `src-tauri/src/config.rs`: app config and OCR endpoint settings
- `src-tauri/tests/`: Rust integration tests
- `src/**/*.test.tsx`: frontend component tests
- `docs/superpowers/specs/2026-03-28-快写-mvp-design.md`: approved MVP spec

## Task 1: Bootstrap App Shell and Build Tooling

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `vite.config.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/router/index.tsx`
- Create: `src/layouts/app-shell.tsx`
- Create: `src/styles/globals.css`
- Create: `src/test/setup.ts`
- Create: `src/test/render.tsx`
- Create: `vitest.config.ts`

- [ ] **Step 1: Write the failing frontend smoke test**

```tsx
import { render, screen } from '@testing-library/react'
import { App } from '../App'

test('renders app navigation shell', () => {
  render(<App />)
  expect(screen.getByText('Projects')).toBeInTheDocument()
  expect(screen.getByText('Materials')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/App.test.tsx`
Expected: FAIL because the app shell and test setup do not exist yet.

- [ ] **Step 3: Scaffold the frontend app shell**

Create a minimal React app with:

```tsx
export function App() {
  return (
    <div>
      <nav>
        <a>Projects</a>
        <a>Materials</a>
        <a>Templates</a>
        <a>Styles</a>
      </nav>
    </div>
  )
}
```

Set up Vite, Tailwind, Vitest, React Router, and a single application shell component.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/App.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json vite.config.ts tailwind.config.ts postcss.config.js index.html src vitest.config.ts
git commit -m "chore: bootstrap 快写 desktop shell"
```

## Task 2: Bootstrap Tauri, Logging, and Local Paths

**Files:**
- Create: `src-tauri/Cargo.toml`
- Create: `src-tauri/tauri.conf.json`
- Create: `src-tauri/build.rs`
- Create: `src-tauri/src/main.rs`
- Create: `src-tauri/src/lib.rs`
- Create: `src-tauri/src/config.rs`

- [ ] **Step 1: Write the failing Rust startup test**

```rust
#[test]
fn app_config_exposes_material_storage_dir_name() {
    let config = AppConfig::default();
    assert_eq!(config.materials_dir_name, "materials");
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test app_config_exposes_material_storage_dir_name --manifest-path src-tauri/Cargo.toml`
Expected: FAIL because the Tauri crate and config module are not defined.

- [ ] **Step 3: Add the Tauri shell and config module**

Create a minimal Tauri 2 application, register logging/plugin dependencies, and define:

```rust
#[derive(Debug, Clone)]
pub struct AppConfig {
    pub materials_dir_name: String,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            materials_dir_name: "materials".into(),
        }
    }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test app_config_exposes_material_storage_dir_name --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri
git commit -m "chore: bootstrap tauri runtime and config"
```

## Task 3: Create SQLite Schema and Migration Runner

**Files:**
- Create: `src-tauri/src/db/mod.rs`
- Create: `src-tauri/src/db/schema.rs`
- Create: `src-tauri/src/db/connection.rs`
- Create: `src-tauri/src/db/repositories/mod.rs`
- Test: `src-tauri/tests/schema_migrations.rs`

- [ ] **Step 1: Write the failing migration test**

```rust
#[test]
fn migrations_create_projects_and_material_fts_tables() {
    let conn = open_test_connection();
    run_migrations(&conn).unwrap();

    assert!(table_exists(&conn, "projects"));
    assert!(table_exists(&conn, "materials"));
    assert!(table_exists(&conn, "material_contents"));
    assert!(table_exists(&conn, "material_content_fts"));
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test migrations_create_projects_and_material_fts_tables --manifest-path src-tauri/Cargo.toml`
Expected: FAIL because no schema or migration runner exists.

- [ ] **Step 3: Implement the initial database schema**

Create migrations for:

- `projects`
- `project_categories`
- `templates`
- `template_categories`
- `styles`
- `style_categories`
- `materials`
- `material_categories`
- `project_materials`
- `documents`
- `extraction_jobs`
- `material_contents`
- `material_content_fts`

Use SQLite FTS5 for keyword search.

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test migrations_create_projects_and_material_fts_tables --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/db src-tauri/tests/schema_migrations.rs
git commit -m "feat: add sqlite schema and migration runner"
```

## Task 4: Implement Project Repository and Commands

**Files:**
- Create: `src-tauri/src/domain/projects.rs`
- Create: `src-tauri/src/db/repositories/projects.rs`
- Create: `src-tauri/src/commands/projects.rs`
- Test: `src-tauri/tests/projects_repository.rs`

- [ ] **Step 1: Write the failing project repository test**

```rust
#[test]
fn create_project_persists_default_template_and_style_ids() {
    let repo = project_repo();
    let project = repo.create(CreateProjectInput {
        name: "Article Alpha".into(),
        description: Some("Draft project".into()),
        category_id: None,
        template_id: Some("tpl-1".into()),
        style_id: Some("sty-1".into()),
    }).unwrap();

    assert_eq!(project.name, "Article Alpha");
    assert_eq!(project.template_id.as_deref(), Some("tpl-1"));
    assert_eq!(project.style_id.as_deref(), Some("sty-1"));
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test create_project_persists_default_template_and_style_ids --manifest-path src-tauri/Cargo.toml`
Expected: FAIL because the project domain, repository, and command layer do not exist.

- [ ] **Step 3: Implement project CRUD**

Add:

- domain types for project records and request payloads
- repository methods for create, update, list, delete, and get
- Tauri commands for frontend invocation

Support one optional category, one optional default template, and one optional default style per project.

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test create_project_persists_default_template_and_style_ids --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/domain/projects.rs src-tauri/src/db/repositories/projects.rs src-tauri/src/commands/projects.rs src-tauri/tests/projects_repository.rs
git commit -m "feat: add project persistence and commands"
```

## Task 5: Implement Template Repository, Commands, and UI

**Files:**
- Create: `src-tauri/src/domain/templates.rs`
- Create: `src-tauri/src/db/repositories/templates.rs`
- Create: `src-tauri/src/commands/templates.rs`
- Create: `src/features/templates/types.ts`
- Create: `src/features/templates/api.ts`
- Create: `src/pages/templates-page.tsx`
- Create: `src/components/templates/template-list.tsx`
- Test: `src-tauri/tests/templates_repository.rs`
- Test: `src/components/templates/template-list.test.tsx`

- [ ] **Step 1: Write the failing backend and frontend tests**

```rust
#[test]
fn create_template_persists_body_content() {
    let repo = template_repo();
    let template = repo.create(CreateTemplateInput {
        title: "Press Release".into(),
        description: Some("Launch template".into()),
        category_id: None,
        body: "<p>Headline</p><p>Body</p>".into(),
    }).unwrap();

    assert!(template.body.contains("Headline"));
}
```

```tsx
test('renders saved template title', async () => {
  render(<TemplateList templates={[{ id: '1', title: 'Press Release', body: '<p>Body</p>' }]} />)
  expect(screen.getByText('Press Release')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test create_template_persists_body_content --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `pnpm vitest run src/components/templates/template-list.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement template CRUD end to end**

Backend:

- template domain type
- SQLite repository
- Tauri commands

Frontend:

- template API wrapper
- template page
- list and form components

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test create_template_persists_body_content --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run src/components/templates/template-list.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/domain/templates.rs src-tauri/src/db/repositories/templates.rs src-tauri/src/commands/templates.rs src/features/templates src/pages/templates-page.tsx src/components/templates src-tauri/tests/templates_repository.rs
git commit -m "feat: add template library management"
```

## Task 6: Implement Style Repository, Commands, and UI

**Files:**
- Create: `src-tauri/src/domain/styles.rs`
- Create: `src-tauri/src/db/repositories/styles.rs`
- Create: `src-tauri/src/commands/styles.rs`
- Create: `src/features/styles/types.ts`
- Create: `src/features/styles/api.ts`
- Create: `src/pages/styles-page.tsx`
- Create: `src/components/styles/style-list.tsx`
- Test: `src-tauri/tests/styles_repository.rs`
- Test: `src/components/styles/style-list.test.tsx`

- [ ] **Step 1: Write the failing backend and frontend tests**

```rust
#[test]
fn create_style_persists_guidance_and_example() {
    let repo = style_repo();
    let style = repo.create(CreateStyleInput {
        title: "Formal Business".into(),
        description: Some("Reserved professional tone".into()),
        category_id: None,
        guidance: "Use formal and concise language.".into(),
        example_text: Some("We are pleased to announce...".into()),
    }).unwrap();

    assert!(style.guidance.contains("formal"));
}
```

```tsx
test('renders style title and guidance preview', () => {
  render(<StyleList styles={[{ id: '1', title: 'Formal Business', guidance: 'Use formal tone.' }]} />)
  expect(screen.getByText('Formal Business')).toBeInTheDocument()
  expect(screen.getByText('Use formal tone.')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test create_style_persists_guidance_and_example --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `pnpm vitest run src/components/styles/style-list.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement style CRUD end to end**

Support title, description, category, guidance text, and optional example text.

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test create_style_persists_guidance_and_example --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run src/components/styles/style-list.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/domain/styles.rs src-tauri/src/db/repositories/styles.rs src-tauri/src/commands/styles.rs src/features/styles src/pages/styles-page.tsx src/components/styles src-tauri/tests/styles_repository.rs
git commit -m "feat: add style library management"
```

## Task 7: Implement Project List and Project Form UI

**Files:**
- Create: `src/features/projects/types.ts`
- Create: `src/features/projects/api.ts`
- Create: `src/pages/projects-page.tsx`
- Create: `src/components/projects/project-list.tsx`
- Create: `src/components/projects/project-form-dialog.tsx`
- Test: `src/components/projects/project-list.test.tsx`

- [ ] **Step 1: Write the failing frontend test**

```tsx
test('renders project name with assigned template and style labels', () => {
  render(
    <ProjectList
      projects={[
        {
          id: 'p1',
          name: 'Campaign Draft',
          templateTitle: 'Press Release',
          styleTitle: 'Formal Business',
        },
      ]}
    />
  )

  expect(screen.getByText('Campaign Draft')).toBeInTheDocument()
  expect(screen.getByText('Press Release')).toBeInTheDocument()
  expect(screen.getByText('Formal Business')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/components/projects/project-list.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement project page and form**

Build list and dialog components that consume the project commands and allow selecting a template and style at create/edit time.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/components/projects/project-list.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/projects src/pages/projects-page.tsx src/components/projects
git commit -m "feat: add project management ui"
```

## Task 8: Implement File Storage Service and Import Metadata

**Files:**
- Create: `src-tauri/src/domain/materials.rs`
- Create: `src-tauri/src/services/storage_service.rs`
- Create: `src-tauri/src/services/import_service.rs`
- Create: `src-tauri/src/db/repositories/materials.rs`
- Create: `src-tauri/src/commands/materials.rs`
- Test: `src-tauri/tests/material_import.rs`

- [ ] **Step 1: Write the failing import metadata test**

```rust
#[test]
fn import_material_copies_file_and_creates_pending_record() {
    let service = material_import_service();
    let imported = service.import_file(sample_pdf_path()).unwrap();

    assert_eq!(imported.extraction_status, "pending");
    assert!(imported.stored_path.ends_with("original.pdf"));
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test import_material_copies_file_and_creates_pending_record --manifest-path src-tauri/Cargo.toml`
Expected: FAIL because material import services do not exist.

- [ ] **Step 3: Implement storage and import services**

Behavior:

- accept local file path
- validate supported extensions
- generate material id
- create `app_data/materials/<id>/`
- copy the original file into managed storage
- write metadata into `materials`
- create an initial `extraction_jobs` row with `pending`

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test import_material_copies_file_and_creates_pending_record --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/domain/materials.rs src-tauri/src/services/storage_service.rs src-tauri/src/services/import_service.rs src-tauri/src/db/repositories/materials.rs src-tauri/src/commands/materials.rs src-tauri/tests/material_import.rs
git commit -m "feat: add managed file import pipeline"
```

## Task 9: Implement PDF and Word Text Extraction

**Files:**
- Modify: `src-tauri/src/services/extraction_service.rs`
- Modify: `src-tauri/src/db/repositories/materials.rs`
- Modify: `src-tauri/src/db/repositories/search.rs`
- Create: `src-tauri/src/services/document_extractors/pdf_extractor.rs`
- Create: `src-tauri/src/services/document_extractors/word_extractor.rs`
- Test: `src-tauri/tests/material_extraction.rs`

- [ ] **Step 1: Write the failing extraction tests**

```rust
#[test]
fn pdf_extraction_stores_searchable_text() {
    let service = extraction_service();
    let material_id = import_pdf_fixture();

    service.process_material(&material_id).unwrap();

    let content = load_material_content(&material_id);
    assert!(content.plain_text.contains("Quarterly results"));
}
```

```rust
#[test]
fn word_extraction_stores_searchable_text() {
    let service = extraction_service();
    let material_id = import_docx_fixture();

    service.process_material(&material_id).unwrap();

    let content = load_material_content(&material_id);
    assert!(content.plain_text.contains("Launch plan"));
}
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test pdf_extraction_stores_searchable_text --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `cargo test word_extraction_stores_searchable_text --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

- [ ] **Step 3: Implement local document extraction**

Use `pdf-extract` for PDF and a `.docx` parsing library for Word. Normalize extracted text into:

```rust
pub struct ExtractedMaterialContent {
    pub material_id: String,
    pub plain_text: String,
}
```

Persist extracted text to `material_contents` and mirror it into the FTS table.

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test pdf_extraction_stores_searchable_text --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `cargo test word_extraction_stores_searchable_text --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/services/extraction_service.rs src-tauri/src/services/document_extractors src-tauri/src/db/repositories/materials.rs src-tauri/src/db/repositories/search.rs src-tauri/tests/material_extraction.rs
git commit -m "feat: add pdf and word extraction pipeline"
```

## Task 10: Implement OCR Client for Images

**Files:**
- Modify: `src-tauri/src/config.rs`
- Create: `src-tauri/src/services/ocr_service.rs`
- Modify: `src-tauri/src/services/extraction_service.rs`
- Test: `src-tauri/tests/ocr_service.rs`

- [ ] **Step 1: Write the failing OCR test**

```rust
#[tokio::test]
async fn image_ocr_returns_plain_text_from_api_response() {
    let client = fake_ocr_client_with_response(r#"{"text":"Invoice Number 2048"}"#);
    let text = client.extract_text(sample_image_path()).await.unwrap();
    assert!(text.contains("Invoice Number 2048"));
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test image_ocr_returns_plain_text_from_api_response --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

- [ ] **Step 3: Implement OCR integration**

Add config for:

- OCR API base URL
- OCR API key
- OCR model name
- request timeout

Implement an async OCR client that:

- loads image bytes
- sends a request to the configured API
- parses plain text from the response
- returns normalized text for indexing

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test image_ocr_returns_plain_text_from_api_response --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/config.rs src-tauri/src/services/ocr_service.rs src-tauri/src/services/extraction_service.rs src-tauri/tests/ocr_service.rs
git commit -m "feat: add image ocr integration"
```

## Task 11: Implement Background Extraction Worker and Retry Flow

**Files:**
- Create: `src-tauri/src/tasks/extraction_worker.rs`
- Modify: `src-tauri/src/services/extraction_service.rs`
- Modify: `src-tauri/src/commands/materials.rs`
- Test: `src-tauri/tests/extraction_worker.rs`

- [ ] **Step 1: Write the failing worker test**

```rust
#[tokio::test]
async fn failed_material_can_be_requeued_and_completed() {
    let worker = extraction_worker();
    let material_id = import_failed_image_fixture();

    worker.retry(&material_id).await.unwrap();

    let record = load_material(&material_id);
    assert_eq!(record.extraction_status, "succeeded");
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test failed_material_can_be_requeued_and_completed --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

- [ ] **Step 3: Implement async worker and retry path**

Requirements:

- queue pending materials after import
- update status from `pending` to `processing` to `succeeded` or `failed`
- persist failure detail
- expose a retry command for failed materials
- on startup, requeue jobs left in `pending` or `processing`

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test failed_material_can_be_requeued_and_completed --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/tasks/extraction_worker.rs src-tauri/src/services/extraction_service.rs src-tauri/src/commands/materials.rs src-tauri/tests/extraction_worker.rs
git commit -m "feat: add background extraction worker and retry flow"
```

## Task 12: Implement Material Search Repository and Commands

**Files:**
- Create: `src-tauri/src/db/repositories/search.rs`
- Modify: `src-tauri/src/commands/materials.rs`
- Test: `src-tauri/tests/material_search.rs`

- [ ] **Step 1: Write the failing search test**

```rust
#[test]
fn material_search_returns_ranked_snippets() {
    seed_searchable_material("m1", "The launch plan includes a Shanghai event.");
    let repo = search_repo();

    let results = repo.search_materials("Shanghai").unwrap();

    assert_eq!(results.len(), 1);
    assert!(results[0].snippet.contains("Shanghai"));
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test material_search_returns_ranked_snippets --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

- [ ] **Step 3: Implement search repository**

Use SQLite FTS5 to:

- query keyword matches
- rank results
- generate lightweight snippets
- return material id, title, category label, updated timestamp, and snippet

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test material_search_returns_ranked_snippets --manifest-path src-tauri/Cargo.toml`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/db/repositories/search.rs src-tauri/src/commands/materials.rs src-tauri/tests/material_search.rs
git commit -m "feat: add material full text search"
```

## Task 13: Implement Material Library UI

**Files:**
- Create: `src/features/materials/types.ts`
- Create: `src/features/materials/api.ts`
- Create: `src/pages/materials-page.tsx`
- Create: `src/components/materials/material-upload-dialog.tsx`
- Create: `src/components/materials/material-list.tsx`
- Create: `src/components/materials/material-search-panel.tsx`
- Test: `src/components/materials/material-list.test.tsx`
- Test: `src/components/materials/material-search-panel.test.tsx`

- [ ] **Step 1: Write the failing frontend tests**

```tsx
test('renders material extraction status badge', () => {
  render(
    <MaterialList
      materials={[{ id: 'm1', title: 'launch-plan.pdf', extractionStatus: 'processing' }]}
    />
  )

  expect(screen.getByText('processing')).toBeInTheDocument()
})
```

```tsx
test('renders search snippet from results', () => {
  render(
    <MaterialSearchPanel
      results={[{ id: 'm1', title: 'launch-plan.pdf', snippet: 'Shanghai event' }]}
    />
  )

  expect(screen.getByText('Shanghai event')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm vitest run src/components/materials/material-list.test.tsx`
Expected: FAIL

Run: `pnpm vitest run src/components/materials/material-search-panel.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement material library UI**

Build:

- material list page
- upload dialog using Tauri file chooser
- extraction status badges
- retry action for failed materials
- keyword search panel

- [ ] **Step 4: Run tests to verify they pass**

Run: `pnpm vitest run src/components/materials/material-list.test.tsx`
Expected: PASS

Run: `pnpm vitest run src/components/materials/material-search-panel.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/materials src/pages/materials-page.tsx src/components/materials
git commit -m "feat: add material library ui"
```

## Task 14: Implement Workspace Repository, Commands, and Rich Text Editor

**Files:**
- Create: `src-tauri/src/domain/workspace.rs`
- Create: `src-tauri/src/db/repositories/documents.rs`
- Create: `src-tauri/src/commands/workspace.rs`
- Create: `src-tauri/src/services/workspace_service.rs`
- Create: `src/features/workspace/types.ts`
- Create: `src/features/workspace/api.ts`
- Create: `src/components/editor/rich-text-editor.tsx`
- Create: `src/lib/editor/serialization.ts`
- Test: `src-tauri/tests/workspace_repository.rs`
- Test: `src/components/editor/rich-text-editor.test.tsx`

- [ ] **Step 1: Write the failing backend and frontend tests**

```rust
#[test]
fn create_or_load_project_document_returns_existing_content() {
    let service = workspace_service();
    service.save_document("p1", "<p>Intro</p>").unwrap();

    let document = service.load_document("p1").unwrap();
    assert!(document.body.contains("Intro"));
}
```

```tsx
test('renders existing html content inside the editor', () => {
  render(<RichTextEditor initialHtml="<p>Intro</p>" onChange={() => {}} />)
  expect(screen.getByText('Intro')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test create_or_load_project_document_returns_existing_content --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `pnpm vitest run src/components/editor/rich-text-editor.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement document persistence and editor wrapper**

Requirements:

- one document per project
- HTML body storage in SQLite
- debounced autosave API
- editor wrapper that accepts initial HTML and emits HTML updates

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test create_or_load_project_document_returns_existing_content --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run src/components/editor/rich-text-editor.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/domain/workspace.rs src-tauri/src/db/repositories/documents.rs src-tauri/src/commands/workspace.rs src-tauri/src/services/workspace_service.rs src/features/workspace src/components/editor src/lib/editor src-tauri/tests/workspace_repository.rs
git commit -m "feat: add project writing workspace foundation"
```

## Task 15: Implement Project Workspace Page With Template, Style, and Material Panels

**Files:**
- Create: `src/pages/project-workspace-page.tsx`
- Create: `src/components/workspace/style-panel.tsx`
- Create: `src/components/workspace/material-panel.tsx`
- Modify: `src/features/projects/api.ts`
- Modify: `src/features/workspace/api.ts`
- Test: `src/pages/project-workspace-page.test.tsx`

- [ ] **Step 1: Write the failing workspace page test**

```tsx
test('renders editor with style and material side panels', async () => {
  render(<ProjectWorkspacePage projectId="p1" />)

  expect(await screen.findByText('Style Guidance')).toBeInTheDocument()
  expect(await screen.findByText('Reference Materials')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest run src/pages/project-workspace-page.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement integrated workspace page**

The page should:

- load project metadata
- load or create the project document
- show the selected style guidance
- list project-linked materials
- allow keyword search inside the reference panel
- allow initializing an empty document from the selected template

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest run src/pages/project-workspace-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/pages/project-workspace-page.tsx src/components/workspace src/features/projects/api.ts src/features/workspace/api.ts
git commit -m "feat: add integrated project writing workspace"
```

## Task 16: Add Category CRUD and Shared Selection Components

**Files:**
- Create: `src-tauri/src/commands/categories.rs`
- Create: `src-tauri/src/db/repositories/categories.rs`
- Create: `src/features/categories/api.ts`
- Create: `src/components/shared/category-select.tsx`
- Test: `src-tauri/tests/categories_repository.rs`
- Test: `src/components/shared/category-select.test.tsx`

- [ ] **Step 1: Write the failing category tests**

```rust
#[test]
fn create_material_category_returns_saved_label() {
    let repo = categories_repo();
    let category = repo.create("material", "Research").unwrap();
    assert_eq!(category.label, "Research");
}
```

```tsx
test('renders available category labels in selector', () => {
  render(<CategorySelect categories={[{ id: 'c1', label: 'Research' }]} value={null} onChange={() => {}} />)
  expect(screen.getByText('Research')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test create_material_category_returns_saved_label --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `pnpm vitest run src/components/shared/category-select.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement shared category management**

Keep categories single-level. Support separate category collections for projects, templates, styles, and materials.

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test create_material_category_returns_saved_label --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run src/components/shared/category-select.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/commands/categories.rs src-tauri/src/db/repositories/categories.rs src/features/categories src/components/shared src-tauri/tests/categories_repository.rs
git commit -m "feat: add shared category management"
```

## Task 17: Recovery, Error UX, and Observability

**Files:**
- Modify: `src-tauri/src/tasks/extraction_worker.rs`
- Modify: `src-tauri/src/services/import_service.rs`
- Modify: `src-tauri/src/services/extraction_service.rs`
- Modify: `src/components/materials/material-list.tsx`
- Modify: `src/pages/project-workspace-page.tsx`
- Test: `src-tauri/tests/startup_recovery.rs`
- Test: `src/components/materials/material-errors.test.tsx`

- [ ] **Step 1: Write the failing recovery and UI error tests**

```rust
#[tokio::test]
async fn processing_jobs_are_requeued_on_startup() {
    seed_stuck_job("m1", "processing");
    let worker = extraction_worker();
    worker.resume_incomplete_jobs().await.unwrap();

    assert_eq!(load_job_status("m1"), "processing");
}
```

```tsx
test('renders retry action for failed material extraction', () => {
  render(
    <MaterialList
      materials={[{ id: 'm1', title: 'scan.jpg', extractionStatus: 'failed', errorMessage: 'timeout' }]}
    />
  )

  expect(screen.getByText('Retry')).toBeInTheDocument()
  expect(screen.getByText('timeout')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cargo test processing_jobs_are_requeued_on_startup --manifest-path src-tauri/Cargo.toml`
Expected: FAIL

Run: `pnpm vitest run src/components/materials/material-errors.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement recovery and user-facing error details**

Add:

- startup requeue for pending and processing jobs
- structured error persistence for extraction failures
- user-visible retry controls and error labels
- logging around import, OCR, extraction, and search failures

- [ ] **Step 4: Run tests to verify they pass**

Run: `cargo test processing_jobs_are_requeued_on_startup --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run src/components/materials/material-errors.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src-tauri/src/tasks/extraction_worker.rs src-tauri/src/services/import_service.rs src-tauri/src/services/extraction_service.rs src/components/materials/material-list.tsx src/pages/project-workspace-page.tsx src-tauri/tests/startup_recovery.rs
git commit -m "feat: harden extraction recovery and error handling"
```

## Task 18: End-to-End Verification and Packaging Readiness

**Files:**
- Create: `e2e/快写-mvp.spec.ts`
- Create: `playwright.config.ts`
- Modify: `package.json`
- Modify: `src-tauri/tauri.conf.json`

- [ ] **Step 1: Write the failing MVP end-to-end test**

```ts
import { test, expect } from '@playwright/test'

test('user can create project import material search and write', async ({ page }) => {
  await page.goto('/')
  await page.getByText('New Project').click()
  await page.getByLabel('Project Name').fill('Launch Draft')
  await page.getByText('Create').click()
  await page.getByText('Materials').click()
  await expect(page.getByText('Import Material')).toBeVisible()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm playwright test e2e/快写-mvp.spec.ts`
Expected: FAIL

- [ ] **Step 3: Implement the missing glue and packaging checks**

Finish any missing route wiring, startup hooks, and local configuration so the full flow works in a packaged desktop-ready development build.

- [ ] **Step 4: Run the full verification suite**

Run: `cargo test --manifest-path src-tauri/Cargo.toml`
Expected: PASS

Run: `pnpm vitest run`
Expected: PASS

Run: `pnpm playwright test e2e/快写-mvp.spec.ts`
Expected: PASS

Run: `pnpm tauri build --debug`
Expected: PASS or at minimum a successful desktop bundle generation step in the local environment.

- [ ] **Step 5: Commit**

```bash
git add e2e playwright.config.ts package.json src-tauri/tauri.conf.json
git commit -m "test: verify 快写 mvp end to end"
```

## Implementation Notes

- Prefer generating UUID-style string ids in Rust instead of relying on frontend-generated ids.
- Keep document storage as HTML in MVP to minimize editor integration complexity.
- Do not preserve rich formatting from imported PDF or Word files. Extract plain text only.
- Treat OCR as best-effort content extraction. A failed OCR attempt must not block file availability in the material library.
- Keep category systems independent and single-level for the first release.
- Avoid adding vector search, prompt templates, or AI writing actions during MVP implementation.

## Verification Checklist

- [ ] `cargo test --manifest-path src-tauri/Cargo.toml`
- [ ] `pnpm vitest run`
- [ ] `pnpm playwright test`
- [ ] `pnpm tauri build --debug`

## Risks to Watch During Execution

- Word extraction crate compatibility may require replacing the initial parser choice.
- Rich text editor data model drift can create autosave bugs if HTML serialization is not stable.
- OCR API quotas and latency can make extraction worker retries noisy unless rate limits are respected.
- SQLite FTS snippet generation can produce poor UX if text normalization is inconsistent across extractors.
