# FALCON Backend

Financial Analysis Copilot for Organizations — Backend API.

## Stack

| Layer | Technology |
|---|---|
| API Framework | FastAPI + Uvicorn |
| Config | pydantic-settings |
| Background Tasks | Taskiq + Redis |
| AI Orchestration | LangGraph (wired in Iteration 2) |
| Vector Store | ChromaDB (wired in Iteration 2) |
| Package Manager | uv |

## Quick Start

```bash
# 1. Install dependencies
uv sync --extra dev

# 2. Copy env template
cp .env.example .env

# 3. Start the API server (hot-reload)
make run

# 4. Start the background worker (requires Redis)
make worker
```

The API will be available at http://localhost:8000.
Interactive docs at http://localhost:8000/docs.

## Run with Docker

```bash
# From the repo root
docker compose up --build
```

Services started:
- `backend` → http://localhost:8000
- `chromadb` → http://localhost:8001
- `redis` → localhost:6379

## Project Structure

```
backend/
├── app/
│   ├── api/            # FastAPI routers (documents, qa, brief)
│   ├── core/           # Config (pydantic-settings Settings)
│   ├── ingestion/      # Docling parsing pipeline (Iteration 2)
│   ├── retrieval/      # ChromaDB vector queries (Iteration 2)
│   ├── workflows/      # LangGraph StateGraphs (Iteration 2)
│   ├── workers/        # Taskiq broker + background tasks
│   └── main.py         # FastAPI app factory + entrypoint
├── .env.example
├── Dockerfile.backend
├── Makefile
└── pyproject.toml
```

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Service health check |
| POST | `/api/v1/documents/upload` | Upload a financial PDF |
| GET | `/api/v1/documents` | List active documents |
| GET | `/api/v1/documents/{id}/status` | Get ingestion status |
| DELETE | `/api/v1/documents/{id}` | Remove a document |
| POST | `/api/v1/qa` | Ask a financial question |
| POST | `/api/v1/brief/generate` | Trigger Intelligence Brief |
| GET | `/api/v1/brief/{task_id}/status` | Poll brief generation status |

## Development Commands

```bash
make run      # Start API server with hot-reload
make worker   # Start Taskiq background worker
make lint     # Run ruff linter
make format   # Run ruff formatter
make test     # Run pytest
```
