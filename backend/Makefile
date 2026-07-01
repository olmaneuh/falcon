# ------------------------------------------------------------------------------
# FALCON backend Makefile
# Conventions:
# - Uses `uv` for venv + dependency management
# - Installs from backend/ `pyproject.toml`
# ------------------------------------------------------------------------------

# Service configuration
PYTHON_VERSION ?= 3.12
VENV_DIR       ?= .venv
APP            ?= app.main:app
HOST           ?= 0.0.0.0
PORT           ?= 8000

# Container settings
IMAGE_NAME     ?= falcon-backend
CONTAINER_NAME ?= falcon-backend
DOCKERFILE     ?= Dockerfile.backend
COMPOSE_FILE   ?= ../docker-compose.yml

.PHONY: help venv install dev-install setup-dev run worker test lint format clean clean-all docker-build docker-run docker-stop docker-clean compose-up compose-down

help: ## Show available Make commands
	@awk 'BEGIN {FS = ":.*## "; print "Available commands:"} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# -----------------------------
# Prerequisites
# -----------------------------

check-uv:
	@command -v uv >/dev/null 2>&1 || { echo "uv is required but was not found in PATH."; exit 1; }

check-docker:
	@command -v docker >/dev/null 2>&1 || { echo "docker is required but was not found in PATH."; exit 1; }

check-compose: check-docker
	@docker compose version >/dev/null 2>&1 || { echo "docker compose is required but is not available."; exit 1; }

check-env:
	@[ -f .env ] || { echo "Missing .env in backend/."; exit 1; }

# -----------------------------
# Environment setup
# -----------------------------

venv: check-uv ## Create the virtual environment
	@if [ ! -d "$(VENV_DIR)" ]; then \
		echo "Creating virtual environment with Python $(PYTHON_VERSION)..."; \
		uv venv --python $(PYTHON_VERSION); \
	else \
		echo "Virtual environment already exists at $(VENV_DIR)."; \
	fi

install: venv ## Install production dependencies
	@echo "Installing production dependencies via uv..."
	uv sync --no-dev

dev-install: venv ## Install development dependencies
	@echo "Installing dev dependencies via uv (optional dependency: dev)..."
	uv sync --extra dev

setup-dev: dev-install ## Create venv and install all dev dependencies (one-shot full setup)
	@echo "Development environment setup complete."
	@echo "- venv: $(VENV_DIR)"
	@echo "- deps: installed from pyproject.toml"

# -----------------------------
# Development
# -----------------------------

run: check-uv ## Run the FastAPI development server with reload
	@echo "Running FastAPI app: $(APP)"
	uv run uvicorn $(APP) --host $(HOST) --port $(PORT) --reload

worker: check-uv ## Start the Taskiq background worker (processes async tasks)
	@echo "Starting Taskiq background worker..."
	uv run taskiq worker app.workers.tasks:broker

# -----------------------------
# Testing
# -----------------------------

test: check-uv ## Run the test suite
	uv run pytest

# -----------------------------
# Code quality
# -----------------------------

lint: check-uv ## Run Ruff lint checks
	uv run ruff check .

format: check-uv ## Auto-format source files in-place using Ruff
	uv run ruff format .

# -----------------------------
# Cleanup
# -----------------------------

clean: ## Remove Python and tool caches
	find . -type d -name "__pycache__" -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name "*.egg-info" -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name ".pytest_cache" -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name ".mypy_cache" -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name ".ruff_cache" -exec rm -rf {} + 2>/dev/null || true

clean-all: clean ## Remove caches and the virtual environment
	rm -rf $(VENV_DIR)

# -----------------------------
# Container helpers
# -----------------------------

docker-build: check-docker ## Build the backend Docker image
	@if [ ! -f "$(DOCKERFILE)" ]; then \
		echo "Missing $(DOCKERFILE) in backend/."; \
		exit 1; \
	fi
	@echo "Building image $(IMAGE_NAME)..."
	docker build -t $(IMAGE_NAME) -f $(DOCKERFILE) .

docker-run: check-docker check-env ## Run the backend container
	@docker rm -f $(CONTAINER_NAME) >/dev/null 2>&1 || true
	@echo "Running container $(CONTAINER_NAME) from image $(IMAGE_NAME)..."
	docker run -d --rm --name $(CONTAINER_NAME) \
		--env-file .env \
		--add-host host.docker.internal:host-gateway \
		-p $(PORT):$(PORT) \
		$(IMAGE_NAME)

docker-stop: check-docker ## Stop the backend container
	docker stop $(CONTAINER_NAME) || true

docker-clean: check-docker docker-stop ## Remove the backend container and image
	docker rm -f $(CONTAINER_NAME) >/dev/null 2>&1 || true
	docker rmi $(IMAGE_NAME) || true

# -----------------------------
# Compose helpers
# -----------------------------

compose-up: check-compose check-env ## Build and start all compose services
	docker compose -f $(COMPOSE_FILE) up --build -d

compose-down: check-compose check-env ## Stop and remove all compose services
	docker compose -f $(COMPOSE_FILE) down
