# LeafScope — frontend

React 19 + Vite + TypeScript + Tailwind CSS client for the FastAPI plant-disease backend.

## Run

```bash
# backend (terminal 1)
cd backend
uvicorn main:app --reload --port 8000

# frontend (terminal 2)
cd frontend
cp .env.example .env      # optional; defaults to http://localhost:8000
npm install
npm run dev               # http://localhost:5173
npm run build             # type-check + production build
```

The backend CORS list allows `http://localhost:5173` and `:3000` only. Keep the dev server on port 5173.

## Notes

- Tokens live in `sessionStorage`; passwords are never stored.
- Login posts `application/x-www-form-urlencoded`; register posts JSON; predict posts multipart field `file`.
- Users can change their preferred advisory language from the app header on any signed-in page. The choice is saved to their account and applies to diagnosis results and history.
- Without `backend/saved_models/best_plant_disease_vit.pth` the backend runs an untrained model, so predictions are not meaningful.

## Test language switching

1. Start the backend and frontend using the commands above, then register or sign in.
2. Use the **Advisory language** selector in the app header to choose English, Hindi, Kannada, or Telugu.
3. If you have saved diagnoses, open **History** and confirm their disease names and advisory text update to the selected language. A diagnosis currently open on the **New diagnosis** page should update too.
4. Refresh the page or sign out and back in; the selected language should remain.
