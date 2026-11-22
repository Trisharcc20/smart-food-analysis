# Database ownership

| Database | Responsibility | Status |
| --- | --- | --- |
| MongoDB Atlas | Users, foods, nutrition, Ayurveda, inventory, rules, notifications | Primary; connect during phase 2 |
| PostgreSQL | Structured analytics, event reporting, audit history (optional) | Disabled |
| Chroma | Chunk embeddings, citations and document metadata for future RAG | Disabled |

- Use a stable `food_id` and `user_id` across modules.
- Nutrition source references, source licence and verification flags are required.
- Do not duplicate or independently update the same business records in both Mongo and Postgres.
- If adding analytics synchronization, make it asynchronous, idempotent and monitored.
- Do not expose passwords, tokens, or database URLs to frontend code.
