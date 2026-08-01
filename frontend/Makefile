# ------------------------------------------------------------------------------
# FALCON frontend Makefile
# Conventions:
# - Docker/Compose targets only — npm scripts live in package.json
# - Installs from frontend/ Dockerfile.frontend
# ------------------------------------------------------------------------------

# Service configuration
IMAGE_NAME     ?= falcon-frontend
CONTAINER_NAME ?= falcon-frontend
DOCKERFILE     ?= Dockerfile.frontend
COMPOSE_FILE   ?= ../docker-compose.yml
PORT           ?= 3000

.PHONY: help check-docker check-env docker-build docker-run docker-stop docker-clean compose-up compose-down

help: ## Show available Make commands
	@awk 'BEGIN {FS = ":.*## "; print "Available commands:"} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# -----------------------------
# Prerequisites
# -----------------------------

check-docker:
	@command -v docker >/dev/null 2>&1 || { echo "docker is required but was not found in PATH."; exit 1; }

check-env:
	@[ -f .env.local ] || { echo "Missing .env.local in frontend/. Copy .env.example: cp .env.example .env.local"; exit 1; }

# -----------------------------
# Container helpers
# -----------------------------

docker-build: check-docker ## Build the frontend Docker image
	@if [ ! -f "$(DOCKERFILE)" ]; then \
		echo "Missing $(DOCKERFILE) in frontend/."; \
		exit 1; \
	fi
	@echo "Building image $(IMAGE_NAME)..."
	docker build -t $(IMAGE_NAME) -f $(DOCKERFILE) .

docker-run: check-docker check-env ## Run the frontend container on port $(PORT)
	@docker rm -f $(CONTAINER_NAME) >/dev/null 2>&1 || true
	@echo "Running container $(CONTAINER_NAME) from image $(IMAGE_NAME)..."
	docker run -d --rm --name $(CONTAINER_NAME) \
		-p $(PORT):$(PORT) \
		$(IMAGE_NAME)

docker-stop: check-docker ## Stop the frontend container
	docker stop $(CONTAINER_NAME) || true

docker-clean: check-docker docker-stop ## Remove the frontend container and image
	docker rm -f $(CONTAINER_NAME) >/dev/null 2>&1 || true
	docker rmi $(IMAGE_NAME) || true

# -----------------------------
# Compose helpers
# -----------------------------

compose-up: check-docker ## Build and start all compose services
	docker compose -f $(COMPOSE_FILE) up --build -d

compose-down: check-docker ## Stop and remove all compose services
	docker compose -f $(COMPOSE_FILE) down
