# Setup and development order

See the root `README.md` for PowerShell commands. Run API and frontend independently.

1. Start the API, open `/docs`, and verify `/api/v1/health`.
2. Start the frontend and inspect the dashboard shell.
3. Add the MongoDB Atlas URI in `backend/.env`, then seed licensed food records.
4. Add and test auth, user-specific inventory and food details.
5. Enable optional databases and ML/RAG features only when tested.
