# Smart Food Analysis System

An extensible **React + FastAPI** architecture for nutrition data, traditional Ayurvedic information, food inventory and food combination checks, with **optional** ML and RAG integrations.

> **Status:** This repository is a **starter scaffold**, not a finished app. The UI shell and a first FastAPI health endpoint run; most features are intentionally marked as future work. Do not present placeholder features as completed functionality.

## Technology and storage responsibilities

- **MongoDB Atlas — main database:** users, food catalog, nutrition and Ayurveda records, inventory, compatibility rules and notifications.
- **PostgreSQL — optional secondary database:** relational reporting, audit records and structured analytics, added only when needed.
- **Chroma — optional third/vector database:** document embeddings for RAG source retrieval, added after data and core app are ready.
- **ML:** independent training/evaluation code under `ml/`; trained artifacts are not included or fabricated. A future inference API can use them.
- **RAG:** documents, indexing, retrieval and grounded answers under `rag/`; disabled initially.

**Source of truth:** do not duplicate mutable user or food data between MongoDB and PostgreSQL. Store cross-system IDs, not conflicting copies, and do not attempt cross-database transactions without an explicit design.

## Prerequisites

- Python 3.11+
- Node.js compatible with Vite 7 (Node 20.19+ or 22.12+)
- VS Code
- MongoDB Atlas account when connecting real data
- Optional: local PostgreSQL or hosted Postgres

## Run backend (Windows PowerShell)

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

Visit http://localhost:8000/docs and http://localhost:8000/api/v1/health.

If PowerShell prevents activation, you may call `.venv\Scripts\python.exe -m pip ...` and `.venv\Scripts\python.exe -m uvicorn ...` directly.

## Run frontend (another terminal)

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173.

## Feature progression

1. Health API, app shell and design tokens (provided)
2. MongoDB access and food catalog; food/nutrition/Ayurveda endpoints
3. Authentication and authorization; per-user inventory and expiry alerts
4. Rule-based, **source-attributed** Ayurveda compatibility and dosha guidance
5. ML data validation, baselines, model evaluation, then serving
6. RAG grounded retrieval, evaluation and safety checks
7. Optional PostgreSQL reporting/analytics and deployment

**Safety:** nutritional information is data-driven; Ayurvedic statements are labeled traditional knowledge, not medical advice. Predicted shelf life does not guarantee food safety. Prioritize confirmed allergies over personalization rules.

## Structure

- `frontend/` — React application, feature-based pages, reusable theme + UI components
- `backend/` — FastAPI modular monolith, feature routers, repositories, and database adapters
- `ml/` — dataset loading, feature prep, training, evaluation, inference
- `rag/` — source-managed text, embeddings, retrieval, grounding
- `data/` — datasets and data source registry
- `docs/` — architecture, database ownership, design system and development notes
- `infra/` — Docker and deployment assets (future)
- `shared/contracts/` — API contract and generated client definitions (future)

Never commit `.env`, raw sensitive data, model weights or local vector stores.
