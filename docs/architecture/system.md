# Architecture decisions

- Frontend: React + Vite, feature folders and centralized CSS design tokens.
- Backend: modular FastAPI monolith, with feature-owned routers/services/repositories and `/api/v1` endpoints.
- Databases: MongoDB is the primary authoritative food/user/inventory store; PostgreSQL is an *optional* second database for reporting; Chroma is an *optional* vector store for RAG documents.
- Machine learning: reproducible training/evaluation in `ml/`, future inference behind a versioned API, no implicit ML claims in the starter.
- RAG: only licensed/source-attributed documents, retriever, grounded answer generation, and reliable abstention.

## Logical architecture

```
React UI -> FastAPI (/api/v1) -> Feature modules -> MongoDB Atlas
                              -> Analytics adapter -> PostgreSQL (optional)
                              -> ML inference (future)
                              -> RAG retrieval -> Chroma (future)
```

No direct database access from the browser. Backend alone holds database credentials.
