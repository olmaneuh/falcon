# FALCON Frontend

Financial Analysis Copilot for Organizations — Frontend application.

## Stack

| Layer           | Technology                                   |
| --------------- | --------------------------------------------- |
| Framework       | Next.js 16 (App Router)                      |
| Language        | TypeScript                                   |
| Styling         | Tailwind CSS + shadcn/ui                     |
| Typography      | Inter (sans) + JetBrains Mono (numeric/mono) |
| Icons           | lucide-react                                 |
| Theme           | next-themes (dark mode default)              |
| Package Manager | npm                                           |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

The app will be available at http://localhost:3000.

## Environment Variables

| Variable              | Default                 | Description                         |
| --------------------- | ----------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Base URL for the FALCON backend API |

> In Iteration 1 all backend calls are mocked. `NEXT_PUBLIC_API_URL` is read by `src/lib/api.ts` but the mocks ignore it. When the backend is ready, remove the mock return values and the real HTTP calls will use this variable automatically.

## npm Scripts

| Script                 | Command                            | Description                              |
| ---------------------- | ---------------------------------- | ---------------------------------------- |
| `npm run dev`          | `next dev`                         | Start development server with hot-reload |
| `npm run build`        | `next build`                       | Production build                         |
| `npm run start`        | `next start`                       | Serve the production build locally       |
| `npm run lint`         | `eslint .`                         | Run ESLint                               |
| `npm run type-check`   | `tsc --noEmit`                     | TypeScript validation without emit       |
| `npm run format`       | `prettier --write .`               | Auto-format all source files             |
| `npm run format:check` | `prettier --check .`               | Check formatting (used in CI)            |
| `npm run check`        | `format:check + type-check + lint` | Full CI validation gate                  |

## Docker & Compose

These targets require `docker` to be installed.

| Target              | Description                                     |
| ------------------- | ----------------------------------------------- |
| `make docker-build` | Build the frontend Docker image                 |
| `make docker-run`   | Run the frontend container on port 3000         |
| `make docker-stop`  | Stop the running container                      |
| `make docker-clean` | Stop container and remove image                 |
| `make compose-up`   | Build and start all services via Docker Compose |
| `make compose-down` | Stop and remove all Compose services            |

Run with Docker Compose (from the repo root):

```bash
docker compose up --build
```

Services started:

- `frontend` → http://localhost:3000
- `backend` → http://localhost:8000

## Project Structure

```
frontend/
├── src/
│   ├── app/                   # Next.js App Router pages and layouts
│   │   ├── layout.tsx         # Root layout (shell, providers, theme)
│   │   ├── page.tsx           # Q&A interface (route: /)
│   │   ├── brief/
│   │   │   └── page.tsx       # Intelligence Brief dashboard (route: /brief)
│   │   ├── loading.tsx        # Global loading skeleton
│   │   ├── error.tsx          # Global error boundary
│   │   └── not-found.tsx      # 404 page
│   ├── components/
│   │   ├── layout/            # Navbar, Sidebar, ThemeToggle, NavLinks
│   │   ├── providers/         # ThemeProvider wrapper
│   │   ├── contexts/          # DebugPanelContext
│   │   ├── documents/         # UploadZone, DocumentCard
│   │   ├── qa/                # ChatThread, ChatInput, AssistantMessage, CitationChip, ...
│   │   ├── brief/             # BriefDashboard, CitationExplorer, all section components
│   │   ├── debug/             # RetrievalDebugPanel, ChunkCard, VectorScoreTable, LLMPromptViewer
│   │   └── ui/                # shadcn/ui generated components
│   ├── hooks/                 # useChat, useDocumentIngestion, useBriefGeneration
│   └── lib/
│       ├── types.ts           # All shared TypeScript interfaces
│       ├── mock-data.ts       # Realistic GOOG mock payloads
│       ├── api.ts             # Backend API client (mocked in Iteration 1)
│       └── utils.ts           # shadcn cn() utility
├── public/                    # Static assets
├── .env.example               # Environment variable template
├── .prettierrc                # Prettier configuration
├── Dockerfile.frontend        # Multi-stage Docker build
├── Makefile                   # Docker/Compose helper targets
├── next.config.mjs            # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── tsconfig.json              # TypeScript configuration
```

## Styling & Brand

The FALCON brand and UI rules (color palette, typography, component treatment) are defined in [`style-guide.md`](./style-guide.md). The palette is implemented as CSS variables in `src/app/globals.css` and mapped to Tailwind tokens in `tailwind.config.ts` — update the values there rather than hardcoding brand colors in individual components.

## Routing

| Route    | Page               | Description                                 |
| -------- | ------------------ | ------------------------------------------- |
| `/`      | Q&A Interface      | Conversational financial Q&A with citations |
| `/brief` | Intelligence Brief | One-click 6-section executive dashboard     |

## Mock Data & API Layer

All backend calls are mocked in Iteration 1. The mock layer lives in two files:

**`src/lib/mock-data.ts`** — Contains realistic Alphabet Inc. (GOOG) Q1 2025 mock data:

- `MOCK_DOCUMENTS` — 3 pre-loaded PDFs (10-K, Earnings, Investor Presentation)
- `MOCK_CHAT_MESSAGES` — A pre-loaded Q&A exchange with citations
- `MOCK_BRIEF` — A complete Intelligence Brief with all 6 sections
- `MOCK_DEBUG_DATA` — Retrieval chunks and LLM prompt for the Debug Panel

**`src/lib/api.ts`** — Async functions matching the real backend contract. When the backend is ready:

1. Remove the `await delay(...)` mock lines
2. Replace the mock `return` statements with real `fetch` calls to `process.env.NEXT_PUBLIC_API_URL`
3. No component code needs to change

## Adding shadcn/ui Components

```bash
npx shadcn@latest add <component-name>
```

Components are installed into `src/components/ui/`. See the full list at https://ui.shadcn.com/docs/components.
