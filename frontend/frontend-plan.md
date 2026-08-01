# FALCON Frontend — Iteration 1 Plan

## Top-Level Overview

**Goal:** Build the first version of the FALCON frontend — a polished, interactive Next.js 14 application that demonstrates the full user experience of the two core MVP workflows: Conversational Q&A and One-Click Intelligence Brief.

**Scope:** All backend calls and AI responses are mocked client-side. Ingestion status progresses automatically via timers. The UI defaults to dark mode with a theme toggle. A slide-out Retrieval Debug Panel is included with mocked data.

**Approach:** Scaffold the Next.js 14 app (App Router + TypeScript + Tailwind + shadcn/ui), define all shared TypeScript types and mock data, build the page layout and shared shell, then implement each major feature area as a focused sub-task. Q&A lives at `/` and Intelligence Brief lives at `/brief` as separate routes.

**Out of Scope (Iteration 1):**

- Real backend calls (all API interactions are mocked)
- Authentication / user accounts
- Evaluation suite UI
- CI/CD pipeline

---

## Sub-Tasks

---

### Sub-Task 1 — Project Scaffold & Tooling

**Intent:** Initialize the Next.js 14 project with the exact tech stack from the spec and configure all tooling before any UI work begins.

**Expected Outcomes:**

- `frontend/` contains a working Next.js 14 App Router project with TypeScript, Tailwind CSS, and shadcn/ui installed and configured.
- `next dev` runs without errors.
- Dark mode is the default theme (via `class` strategy in Tailwind + shadcn).
- A `src/lib/` directory exists with a placeholder API client and shared TypeScript types file.

**Todo List:**

1. Run `npx create-next-app@14` inside `frontend/` with TypeScript, Tailwind CSS, App Router, and `src/` directory layout.
2. Install and configure `shadcn/ui` (run `npx shadcn-ui@latest init`, choose `slate` base color, dark mode via `class`).
3. Install additional dependencies: `lucide-react` (icons), `next-themes` (theme toggle).
4. Configure `tailwind.config.ts` to include `darkMode: 'class'` and the shadcn content paths.
5. Create `src/lib/types.ts` — define all shared TypeScript interfaces (Document, IngestionStatus, QAMessage, Citation, IntelligenceBrief, RetrievalChunk, etc.).
6. Create `src/lib/mock-data.ts` — export all mock payloads: sample documents, a sample Q&A conversation with citations, a full Intelligence Brief object, and sample retrieval debug chunks.
7. Create `src/lib/api.ts` — define async API functions that currently return mock data but match the real backend contract (upload, listDocuments, askQuestion, generateBrief, getBriefStatus, getDocumentStatus).
8. Add a `Dockerfile.frontend` with a minimal multi-stage Next.js build.

**Relevant Context:**

- Tech stack: Next.js 14, React, TypeScript, Tailwind CSS, shadcn/ui (from `falcon-spec.md`)
- Repository layout: `frontend/src/app/`, `frontend/src/components/`, `frontend/src/hooks/`, `frontend/src/lib/` (from `falcon-spec.md`)
- Backend contract: `POST /api/v1/documents/upload`, `GET /api/v1/documents`, `POST /api/v1/qa`, `POST /api/v1/brief/generate`, `GET /api/v1/brief/{task_id}/status`

**Status:** [ ] pending

---

### Sub-Task 2 — App Shell: Layout, Theme Toggle & Navigation

**Intent:** Build the persistent application shell — the top navigation bar, a collapsible left sidebar for document management, and the main content area. Wire up the dark/light theme toggle.

**Expected Outcomes:**

- A root layout wraps the entire app with `ThemeProvider` from `next-themes`.
- A top `Navbar` component displays the FALCON logo/wordmark, a theme toggle button, and a "Retrieval Debug" button that opens the debug panel.
- A left `Sidebar` component shows the active document list (using mock data).
- The main content area renders page-level content via the Next.js `children` slot.
- Theme toggle persists across page reloads.

**Todo List:**

1. Create `src/components/layout/Navbar.tsx` — logo, theme toggle (sun/moon icon), and a "Debug Panel" icon button.
2. Create `src/components/layout/Sidebar.tsx` — document list panel; renders `DocumentCard` components and a document upload zone at the top.
3. Create `src/app/layout.tsx` — root layout wrapping everything in `ThemeProvider`, rendering `Navbar` + `Sidebar` + main content area.
4. Add a `ThemeToggle` component using `useTheme` from `next-themes` with a `Sun`/`Moon` icon from lucide-react.
5. Style the shell: dark navy sidebar, slightly lighter main area, ensuring both light and dark modes look polished.

**Relevant Context:**

- shadcn/ui components: `Button`, `Tooltip`, `Separator`
- `next-themes`: `ThemeProvider` wraps `html` element; `useTheme` hook in client components
- Visual tone: dark mode default, professional financial tool aesthetic

**Status:** [ ] pending

---

### Sub-Task 3 — Document Upload & Ingestion Status Panel

**Intent:** Build the document management UX — drag-and-drop or click-to-upload for PDFs, with real-time timed status progression through the four ingestion stages.

**Expected Outcomes:**

- Users can drag-and-drop or click to select PDF files.
- Each uploaded document shows a status badge that auto-advances: `Uploaded → Parsed → Chunked & Embedded → Index Ready` with ~2–3 second delays between stages.
- Documents persist in local component state for the session.
- A delete button removes a document from the active context.
- "Index Ready" documents appear with a green indicator and are treated as "active context" for Q&A and Brief features.

**Todo List:**

1. Create `src/components/documents/UploadZone.tsx` — drag-and-drop zone with file type validation (PDF only), uses the HTML5 File API.
2. Create `src/components/documents/DocumentCard.tsx` — displays filename, file size, status badge with an animated progress indicator during ingestion.
3. Create `src/hooks/useDocumentIngestion.ts` — manages document state array and the timed status-progression logic (using `setTimeout` chains: Uploaded→Parsed→Chunked→Ready).
4. Integrate `UploadZone` and `DocumentCard` list into `Sidebar.tsx`.
5. Mock 3 pre-loaded sample documents (e.g., `GOOG_10K_2024.pdf`, `GOOG_Q1_2025_Earnings.pdf`, `GOOG_Investor_Presentation.pdf`) visible on first load at "Index Ready" status.

**Relevant Context:**

- Ingestion stages defined in spec: `Uploaded → Parsed → Chunked & Embedded → Index Ready`
- shadcn/ui: `Badge`, `Progress`, `Card`
- Mock documents defined in `src/lib/mock-data.ts` (Sub-Task 1)

**Status:** [ ] pending

---

### Sub-Task 4 — Conversational Q&A Interface

**Intent:** Build the main Q&A chat interface where users ask financial questions and receive structured answers with citations, confidence scores, and reasoning logs.

**Expected Outcomes:**

- A chat-style message thread displays user questions and FALCON responses.
- Each FALCON response includes: the answer text, a list of source citations (document name, page, section, paragraph quote), a confidence badge (Low / Medium / High), and a collapsible reasoning log.
- A text input at the bottom sends questions; pressing Enter or clicking Send triggers a mocked response with a ~1.5 second simulated delay and a loading skeleton.
- A hardcoded "I don't know" response is triggered when the user types a question containing the word "dividend" (to demonstrate the refusal protocol).
- Citations are rendered as clickable chips that expand inline to show the full paragraph quote.

**Todo List:**

1. Create `src/app/page.tsx` — the main page, renders the Q&A interface in the content area.
2. Create `src/components/qa/ChatThread.tsx` — scrollable message list rendering `UserMessage` and `AssistantMessage` components.
3. Create `src/components/qa/AssistantMessage.tsx` — renders the FALCON answer, a `CitationList`, a `ConfidenceBadge`, and a collapsible `ReasoningLog`.
4. Create `src/components/qa/CitationChip.tsx` — a compact chip that expands on click to show the full citation (document, page, section, paragraph quote).
5. Create `src/components/qa/ChatInput.tsx` — textarea input with a Send button; handles Enter key.
6. Create `src/hooks/useChat.ts` — manages the message array state, calls `api.askQuestion()` (mocked), appends responses.
7. Pre-populate the chat with one sample exchange on load (from mock data) so the UI is never empty.

**Relevant Context:**

- Q&A response structure from spec: answer text + sources (file, page, section) + confidence + reasoning
- Mock conversation data defined in `src/lib/mock-data.ts`
- shadcn/ui: `Textarea`, `Button`, `Badge`, `Collapsible`, `Skeleton`

**Status:** [ ] pending

---

### Sub-Task 5 — Intelligence Brief Dashboard

**Intent:** Build the 6-section Intelligence Brief executive dashboard, including the Citation Explorer interaction, and wire up the "Generate Intelligence Brief" button with a mocked background task and polling simulation.

**Expected Outcomes:**

- A "Generate Intelligence Brief" button in the top navigation or toolbar triggers a mock brief generation with a progress overlay (~3 seconds).
- Once generated, the Brief dashboard renders all 6 sections: Snapshot, Quarter Summary, Key Metrics, Driver Analysis, Risk Summary, and Leadership Quotes.
- Every claim in the brief is a clickable `CitationExplorer` element — clicking it opens a popover with a precise citation (document, page, section, paragraph quote).
- Key Metrics are rendered as a structured table/grid with GAAP metric labels and values.
- Leadership Quotes are displayed in a styled blockquote format.
- The Brief dashboard lives at `/brief` — navigation between Q&A (`/`) and Brief (`/brief`) is handled via links in the `Navbar`.

**Todo List:**

1. Create `src/app/brief/page.tsx` — a dedicated route for the Intelligence Brief dashboard.
2. Create `src/components/brief/BriefDashboard.tsx` — container that renders all 6 section components.
3. Create `src/components/brief/BriefSection.tsx` — reusable section wrapper with a header and a body slot.
4. Create `src/components/brief/KeyMetricsTable.tsx` — grid display of Revenue, Gross Margin, Operating Income, Cash, Debt with values and period labels.
5. Create `src/components/brief/CitationExplorer.tsx` — wraps any piece of text; on click opens a `Popover` showing the citation metadata and paragraph quote.
6. Create `src/components/brief/LeadershipQuotes.tsx` — styled blockquote list for direct management quotes.
7. Create `src/components/brief/RiskSummary.tsx` — categorized risk list with `Badge` labels (Operational, Market, Regulatory).
8. Create `src/hooks/useBriefGeneration.ts` — manages brief task state; simulates the `POST /brief/generate` → poll `GET /brief/{task_id}/status` cycle with timed delays.
9. Add the "Generate Intelligence Brief" button to `Navbar.tsx` that triggers the hook.

**Relevant Context:**

- Intelligence Brief structure: Snapshot, Quarter Summary, Key Metrics, Driver Analysis, Risk Summary, Leadership Quotes (from spec)
- Mock brief data defined in `src/lib/mock-data.ts`
- shadcn/ui: `Popover`, `Table`, `Badge`, `Card`, `Tabs`
- Background task flow: `POST /api/v1/brief/generate` returns `{task_id}`, then poll `GET /api/v1/brief/{task_id}/status`

**Status:** [ ] pending

---

### Sub-Task 6 — Retrieval Debug Panel

**Intent:** Build the slide-out developer drawer that displays the mocked retrieval internals: retrieved text chunks, raw vector distance scores, and the intermediate LLM prompt for the last Q&A query.

**Expected Outcomes:**

- Clicking the "Debug Panel" button in the navbar slides open a right-side drawer.
- The drawer shows three sections: (1) Retrieved Chunks — a list of text excerpts with source metadata and a distance score bar; (2) Raw Vector Scores — a table of chunk IDs and cosine similarity scores; (3) LLM Prompt — the full system + user prompt shown in a monospace code block.
- The drawer displays data for the most recently submitted Q&A query.
- Closing the drawer is possible via an X button or by clicking outside.
- All data is mocked from `src/lib/mock-data.ts`.

**Todo List:**

1. Create `src/components/debug/RetrievalDebugPanel.tsx` — a `Sheet` (drawer) component from shadcn/ui anchored to the right side.
2. Create `src/components/debug/ChunkCard.tsx` — displays a retrieved text chunk with source info (document, page) and a visual score bar.
3. Create `src/components/debug/VectorScoreTable.tsx` — table of chunk IDs and cosine similarity scores.
4. Create `src/components/debug/LLMPromptViewer.tsx` — monospace code block showing the full prompt.
5. Wire the drawer open/close state to the "Debug Panel" button in `Navbar.tsx` via a context or prop.
6. Update `useChat.ts` to store the last query's debug data (from mock) so the panel always reflects the last question asked.

**Relevant Context:**

- Mock retrieval chunks defined in `src/lib/mock-data.ts`
- shadcn/ui: `Sheet`, `SheetContent`, `SheetHeader`, `Table`, `ScrollArea`
- Panel is triggered from `Navbar.tsx` (Sub-Task 2)

**Status:** [ ] pending

---

### Sub-Task 7 — Developer Experience: package.json Scripts, Makefile (Docker only) & README

**Intent:** Establish a first-class developer experience using the industry-standard tooling for Next.js — `package.json` scripts as the primary developer interface — plus a thin `Makefile` covering only infrastructure tasks that `npm` cannot express (Docker, Compose). A `README.md` documents everything a developer needs to get started and make changes.

**Rationale:** In the Node/Next.js ecosystem, `package.json` scripts are the universal interface; every developer expects `npm run dev`, `npm run lint`, and `npm run type-check`. A Makefile is not idiomatic here and would create friction. However, Docker and Compose orchestration (tasks with prerequisite guards and multi-line shell logic) are a legitimate and consistent use case for a thin Makefile that mirrors the backend's conventions.

**Expected Outcomes:**

- `package.json` `scripts` block contains all standard developer commands: `dev`, `build`, `start`, `lint`, `type-check`, `format`, `format:check`, and `check` (composite CI gate).
- Prettier is installed and configured so `npm run format` and `npm run format:check` work out of the box.
- A thin `frontend/Makefile` exists **only** for tasks that cannot be expressed as `npm` scripts: Docker image build/run and Compose orchestration — with the same `check-*` guards and `awk`-based `help` pattern as the backend.
- An `.env.example` file documents `NEXT_PUBLIC_API_URL`.
- A `frontend/README.md` covers: stack, quick-start, environment variables, npm scripts reference, Makefile Docker targets, project structure, routing map, mock data swap instructions, and how to add shadcn/ui components.

**Todo List:**

1. Extend `package.json` `scripts` (created by `create-next-app` in Sub-Task 1) with the full idiomatic set:
   - `dev` — `next dev` (already present from scaffold).
   - `build` — `next build` (already present).
   - `start` — `next start` (already present).
   - `lint` — `next lint` (already present).
   - `type-check` — `tsc --noEmit`.
   - `format` — `prettier --write .`
   - `format:check` — `prettier --check .`
   - `check` — `npm run format:check && npm run type-check && npm run lint` (composite CI gate).
2. Install and configure Prettier: add `prettier` as a dev dependency and add a minimal `.prettierrc` (single-quotes, semi-colons, trailing commas).
3. Create `frontend/Makefile` with **only** Docker/Compose targets (no wrappers around npm scripts):
   - `help` — `awk`-based self-documenting target (same pattern as `backend/Makefile`).
   - `check-docker` — guard verifying `docker` is in PATH.
   - `check-env` — guard verifying `.env.local` exists; hints to copy `.env.example`.
   - `docker-build` — builds the `Dockerfile.frontend` image.
   - `docker-run` — runs the frontend container on port 3000.
   - `docker-stop` — stops the running container.
   - `compose-up` — `docker compose -f ../docker-compose.yml up --build -d`.
   - `compose-down` — `docker compose -f ../docker-compose.yml down`.
4. Create `frontend/.env.example`:
   - `NEXT_PUBLIC_API_URL=http://localhost:8000`
5. Create `frontend/README.md` with the following sections:
   - **FALCON Frontend** — one-line description.
   - **Stack** — table matching the spec (Next.js 14, React, TypeScript, Tailwind CSS, shadcn/ui).
   - **Quick Start** — copy `.env.example` → `npm install` → `npm run dev`; link to `http://localhost:3000`.
   - **Environment Variables** — table describing each variable in `.env.example`.
   - **npm Scripts** — table of all `package.json` scripts with descriptions (primary DX section).
   - **Docker & Compose** — table of Makefile targets for Docker tasks.
   - **Project Structure** — annotated directory tree (`src/app/`, `src/components/`, `src/hooks/`, `src/lib/`).
   - **Routing** — table: `/` → Q&A interface, `/brief` → Intelligence Brief dashboard.
   - **Mock Data & API Layer** — explains that all backend calls are mocked in `src/lib/mock-data.ts` and `src/lib/api.ts`; describes the swap to real calls.
   - **Adding shadcn/ui Components** — `npx shadcn-ui@latest add <component>`.

**Relevant Context:**

- Backend `Makefile` at `backend/Makefile` — use the same `awk`-based `help` and `check-*` guard pattern for the Docker-only Makefile.
- Backend `README.md` at `backend/README.md` — match heading structure and table style.
- `Dockerfile.frontend` is created in Sub-Task 1; this sub-task adds the Makefile wrapper and npm scripts around it.
- `NEXT_PUBLIC_API_URL` is the only environment variable needed in Iteration 1.

**Status:** [ ] pending

---

## Implementation Notes

- All mock data should be realistic: use Alphabet Inc. (GOOG) as the example company, with plausible FY2024/Q1-2025 financial figures to match the document names used in Sub-Task 3 (e.g., `GOOG_10K_2024.pdf`, `GOOG_Q1_2025_Earnings.pdf`, `GOOG_Investor_Presentation.pdf`).
- The `src/lib/api.ts` functions must match the real backend contract exactly — when the backend is ready, only the mock return values need to be replaced with real `fetch` calls.
- Use the shadcn/ui `cn()` utility consistently for conditional class merging.
- All components should be fully typed with TypeScript — no `any` types.
- Adhere to Next.js 14 App Router conventions: server components by default, `"use client"` only where interactivity is required.
