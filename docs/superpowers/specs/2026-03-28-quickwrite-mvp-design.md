# QuickWrite MVP Design

**Date:** 2026-03-28

**Status:** Draft for review

## 1. Goal

Build a local desktop writing workspace for QuickWrite that lets users manage projects, templates, writing styles, and source materials, then write inside a rich text editor with searchable reference content from imported PDF, Word, and image files.

The MVP should deliver a stable local-first workflow instead of a broad AI feature set. AI is limited to OCR for imported images.

## 2. Product Scope

### In Scope

- Local desktop app built with Tauri
- Project management
- Template library with categories
- Style library with categories
- Material library for writing references
- Import support for PDF, Word, and image files
- Text extraction from PDF and Word
- OCR extraction for images through the configured LLM API
- Full-text search across extracted material content
- Rich text writing workspace
- Project-level association of template, style, and materials
- Local persistence with SQLite and filesystem storage

### Out of Scope

- Vector embeddings and semantic retrieval
- AI writing generation, rewriting, continuation, or style transfer
- Collaborative editing
- Cloud sync
- Multi-user support
- Deep hierarchical category trees
- Advanced document version history

## 3. Core User Workflow

The MVP centers on one complete loop:

1. Create a project
2. Select a default template and writing style
3. Import reference materials into the material library
4. Extract searchable text from imported files
5. Open the project writing workspace
6. Write in the editor while searching and viewing reference materials

This loop is the primary success criterion for the first release.

## 4. Information Architecture

The application should expose five top-level areas:

### 4.1 Projects

- Create, edit, delete, and browse projects
- Assign one default template
- Assign one default style
- Associate zero or more materials
- Open the project writing document

### 4.2 Materials

- Import PDF, Word, and image files
- Assign a category during creation or later
- View extraction status
- Preview file metadata and extracted text
- Search across all extracted material content

### 4.3 Templates

- Create, edit, delete templates
- Assign categories
- Store title, description, and body content

### 4.4 Styles

- Create, edit, delete styles
- Assign categories
- Store title, description, tone guidance, and example text

### 4.5 Writing Workspace

- Open a project document in a rich text editor
- Initialize document content from the selected template
- Show selected style guidance in a side panel
- Show project-linked materials in a reference panel
- Support searching reference materials without leaving the editor

## 5. Functional Requirements

### 5.1 Project Management

- User can create a project with name and description
- User can set or change the project category
- User can assign a default template
- User can assign a default style
- User can attach and detach materials to the project
- Each project has one primary writing document

### 5.2 Material Library

- User can import one or more files from the local filesystem
- Supported types include PDF, Word, PNG, JPG, JPEG, and WEBP
- Imported files are copied into app-managed storage
- System stores original filename, file type, size, import time, and extraction status
- User can browse materials by category and search keyword
- User can inspect extracted text if available

### 5.3 Extraction and OCR

- PDF text is extracted locally
- Word text is extracted locally
- Image text is extracted through the configured LLM OCR API
- Extraction runs asynchronously after import
- Extraction failures do not remove the imported file
- Failed extraction jobs can be retried manually

### 5.4 Full-Text Search

- Search must cover extracted content from PDF, Word, and image materials
- Search results include material title, category, last updated time, and matched snippet
- Search must be available from the material library and the writing workspace
- Search is keyword-based using SQLite full-text search

### 5.5 Template Library

- User can create and edit reusable writing templates
- Template content can be inserted into new or empty project documents
- Template categories are managed locally

### 5.6 Style Library

- User can create and edit writing styles
- Style entries can include tone description, writing rules, and optional examples
- Style guidance is viewable inside the writing workspace

### 5.7 Writing Workspace

- Each project opens into a rich text editor
- If the project document is empty, the user can initialize it from the selected template
- The editor autosaves locally
- A side panel shows active style guidance
- A side panel lists linked materials and search results

## 6. Non-Functional Requirements

- Local-first operation for all core features except image OCR
- Graceful handling of OCR timeout and API failure
- Import and extraction status must be visible to the user
- Data must remain usable after app restart
- UI should remain responsive while extraction is in progress
- File handling and text indexing must not block the editor

## 7. Technical Architecture

### 7.1 Frontend

- React 18 + TypeScript + Vite
- React Router for top-level navigation
- Zustand for app and UI state
- TanStack Query for async server state and invalidation
- Tailwind CSS + Radix UI + shadcn/ui for interface construction
- Rich text editor embedded in the writing workspace

### 7.2 Backend

- Tauri 2 command layer
- Rust services for file import, parsing, OCR orchestration, indexing, and persistence
- SQLite for business data and full-text search
- Filesystem storage for imported originals

### 7.3 Storage Model

Use two persistence channels:

- SQLite for metadata, relationships, extracted text, and FTS index
- Filesystem for original imported files

Recommended app storage layout:

```text
app_data/
  materials/
    <material_id>/
      original.<ext>
  exports/
  logs/
```

## 8. Data Model

### 8.1 Main Tables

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

### 8.2 Table Responsibilities

- `projects`: project metadata and selected template/style
- `templates`: reusable template definitions
- `styles`: reusable writing style definitions
- `materials`: imported file metadata and status
- `project_materials`: many-to-many relation between projects and materials
- `documents`: project writing documents
- `extraction_jobs`: extraction attempts, status, and error information
- `material_contents`: normalized extracted text used for display and search

### 8.3 Suggested Status Values

For `materials.extraction_status` and `extraction_jobs.status`:

- `pending`
- `processing`
- `succeeded`
- `failed`

## 9. Key Flows

### 9.1 Import Material

1. User selects one or more files
2. Frontend sends import request to Tauri
3. Rust copies files into app-managed storage
4. Rust writes initial metadata to SQLite with `pending` status
5. Background extraction job starts
6. On success, extracted text is stored and indexed
7. On failure, status becomes `failed` with error detail

### 9.2 Open Writing Workspace

1. User opens a project
2. App loads project metadata, selected template, selected style, linked materials, and document content
3. If no document exists, app creates one
4. If the document is empty, user can initialize from template
5. Editor autosaves local changes

### 9.3 Search Reference Material

1. User enters a keyword in search
2. Frontend calls a search command
3. Rust queries SQLite FTS
4. App returns ranked results with snippets
5. User opens result details or associated source item

## 10. Error Handling

### 10.1 Import Errors

- Unsupported file type
- Source file unreadable
- Copy failure
- Duplicate filename collision inside managed storage

Expected behavior:

- Show user-facing error
- Keep successfully imported files
- Allow retry for failed items

### 10.2 Extraction Errors

- PDF parsing failure
- Word extraction failure
- OCR API timeout
- OCR API authentication or quota error
- Content indexing failure

Expected behavior:

- Preserve imported original file
- Mark extraction as failed
- Expose error detail
- Allow manual retry

### 10.3 Persistence Errors

- Database write failure
- App restart during processing

Expected behavior:

- Resume or safely requeue unfinished extraction jobs on next launch
- Never silently lose imported file metadata after a confirmed import

## 11. Testing Strategy

### 11.1 Rust Unit Tests

- Metadata persistence
- File import service
- Extraction state transitions
- Search query layer

### 11.2 Rust Integration Tests

- PDF import through searchable text availability
- Word import through searchable text availability
- Image import through OCR result persistence and search indexing

### 11.3 Frontend Tests

- Project creation flow
- Material import status presentation
- Template and style CRUD
- Search result rendering
- Editor initialization from template

### 11.4 End-to-End Tests

- Create project, import material, wait for extraction, search material, open writing workspace, load template, and save document

## 12. Delivery Strategy

The MVP should be delivered in phases to reduce risk:

### Phase 1: Foundation

- App shell
- Navigation
- SQLite schema
- Local storage bootstrap

### Phase 2: Library Management

- Project CRUD
- Template CRUD
- Style CRUD
- Category management

### Phase 3: Material Ingestion

- File import pipeline
- PDF and Word extraction
- OCR integration for images
- Extraction status UI

### Phase 4: Search and Writing

- Full-text search
- Project-material linking
- Rich text editor
- Template initialization
- Style and material side panels

### Phase 5: Hardening

- Retry flows
- Startup recovery for failed jobs
- Error feedback
- End-to-end verification

## 13. Risks and Constraints

- OCR quality and cost depend on the configured LLM API
- Word extraction library choice may affect `.docx` coverage and formatting fidelity
- Rich text editor selection may influence data format and future export complexity
- Background extraction must be designed carefully to avoid blocking the desktop UI

## 14. Recommended MVP Boundaries

To keep the first release controlled:

- Support category lists as single-level only
- Limit OCR use to image text extraction
- Do not implement AI writing generation yet
- Do not implement semantic retrieval yet
- Prefer one project document per project in MVP
- Treat formatting fidelity for imported files as non-goal; imported content is for reference search, not perfect reproduction

## 15. Success Criteria

The MVP is successful if a user can:

1. Create a project
2. Create or choose a template and style
3. Import PDF, Word, and image files as reference materials
4. Wait for extraction and OCR to complete
5. Search imported content by keyword
6. Open the project writing workspace
7. Write and autosave content locally while consulting reference materials
