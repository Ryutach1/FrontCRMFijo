# Integration hand-off

- **Approved scope:** frontend-only SPA; keep the project free of backend, API server, datastore, persistence, MSW, and real authentication.
- **Backend:** none. No run/build command, port, or health endpoint.
- **Frontend:** workspace root (`.`); React + TypeScript + Vite. Dev: `npm run dev` (Vite, default port 5173); build: `npm run build`; tests: `npm test`.
- **API seam:** `src/api/index.ts`. Current `ApiClient` methods: `listProjects`, `getProject`, `createProject`, `updateProject`, `addComment`, `addFile`, `getCurrentUser`. They are local in-memory demo operations, not HTTP routes. Do not invent live endpoints or wire external services without an approved plan change.
- **Mock files:** `src/api/mockClient.ts`, `src/mocks/data.ts`, `src/api/previewState.ts`, `src/components/PreviewStateSwitcher.tsx`; local types: `src/types/project.ts`, `src/types/sgaStage.ts`.
- **Client navigation inventory (no HTTP methods):**
  - `/login` — mock Portal 3.0 entry and in-memory demo session.
  - `/projects` — local search, filters, sorting, and project list.
  - `/projects/:projectId` — local project detail, SGA timeline, decisions, checklist, activity, and simulated attachments.
  - `/projects/new` — create a project in browser memory.
- **Database/migrations:** none. No migration tool/directory or connection variables. Explicitly create **NO seed data** and no database schema.
- **Shared types:** no shared package; frontend-only types live in `src/types/`.
- **Azure/services:** none; no Essential or Enhancement services.
- **Authentication:** simulated client session only; no credentials, token, identity provider, or protected backend resources.
- **Verification completed:** `npm run build`; `npm test` (2 tests passing).

## Integration results (2026-12-17)

- Scope remains frontend-only: no backend, datastore, migrations, API server, MSW, persistence, or real authentication added.
- Pages use the typed `ApiClient` seam backed by session-only in-memory demo data; login/list/detail/new-project flows are covered by UI smoke tests.
- Removed the forced preview-state override and switcher (`src/api/previewState.ts`, `src/components/PreviewStateSwitcher.tsx`) and their listeners/imports.
- Added accessible names to new-project form controls and updated README scope notes.
- Verification: `npm test` — 4 tests passed; `npm run build` — passed. Vite reports a large-chunk advisory (~845 kB minified).
- No migration or backend smoke test applies to this approved frontend-only project.
