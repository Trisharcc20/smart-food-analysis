# Smart Food Analysis · Architecture prototype

This early React and FastAPI project explores how a searchable food catalogue fits into a larger application. The working path runs from the **Food Explorer** search box to a read-only MongoDB query.

**[Explore Verdant](https://github.com/Trisharcc20/verdant-food-intelligence)** for the fuller research project, including bilingual search, inventory, pairing rules and retrieval experiments.

## Follow a search

1. [Food Explorer](frontend/src/features/foods/pages/FoodExplorerPage.jsx) encodes the search term and displays loading, success or error states.
2. The [API router](backend/app/api/v1/router.py) exposes health and food endpoints.
3. The [food handler](backend/app/modules/foods/router.py) searches names without case sensitivity and returns up to 20 records by default.

Without a MongoDB connection, the health route still works and the food route returns HTTP 503. Set `MONGO_URI` in the local backend environment and populate the `foods` collection to test search.

## Prerequisites

- Python 3.11+
- Node.js compatible with Vite 7 (Node 20.19+ or 22.12+)
- MongoDB Atlas account when connecting real data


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

## Planned work

Authentication, personal inventory, compatibility rules, ML inference and retrieval are roadmap items in this repository. The design keeps reporting and vector search separate from the primary food records.

[Setup guide](docs/setup.md) · [Architecture](docs/architecture/system.md) · [Database ownership](docs/architecture/database_ownership.md) · [Roadmap](docs/roadmap.md)
