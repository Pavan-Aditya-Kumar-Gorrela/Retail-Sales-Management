# Retail Sales Management

This repository contains a full-stack sample application for Retail Sales Management: a React + Vite frontend and a Node.js + Express backend that persists sales data in MongoDB and supports large CSV imports.

This README provides a concise guide to get the project running locally, import your CSV dataset, and where to look for key files.

---

## Quick Links

- Frontend: `frontend/` (React + Vite)
- Backend: `backend/` (Node.js + Express, Mongoose)
- Docs: `docs/architecture.md`

---

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm (bundled with Node.js)
- MongoDB (local or remote)

---

## Setup — Backend

1. Open a terminal and install dependencies:

```powershell
cd "c:\Users\user\Retail Sales Management\backend"
npm install
```

2. Create environment file from the example and update values:

```powershell
copy .env.example .env
# edit .env to set MONGODB_URI and PORT (defaults: 5000)
```

3. Start backend (development):

```powershell
npm run dev
```

Health check: `GET http://localhost:5000/api/health` should return `{ status: 'OK' }`.

---

## Setup — Frontend

1. In a new terminal, install and run the frontend:

```powershell
cd "c:\Users\user\Retail Sales Management\frontend"
npm install
npm run dev
```

2. Create `.env.local` if you need to override the API URL:

```
VITE_API_URL=http://localhost:5000/api
```

Open the Vite local URL printed in the terminal (commonly `http://localhost:5173/`).

---

## Importing CSV Data

There are two ways to import your CSV dataset into the backend's `Sale` collection:

1. One-off script (recommended for local full imports):

```powershell
cd "c:\Users\user\Retail Sales Management\backend"
node scripts/runImportSample.js
```

The script will create a temporary sample or run the full import depending on its configuration and uses the streaming batched importer to avoid OOM issues.

2. HTTP import endpoint (optional): POST to `/api/import/run` with JSON body:

```json
{ "path": "C:\\path\\to\\your\\truestate_assignment_dataset.csv", "batchSize": 500 }
```

Notes:
- Default `batchSize` is 500; lower if you hit memory pressure. The importer performs upserts by `transactionId`.
- For very large imports you can run Node with increased heap: `node --max-old-space-size=4096 scripts/runImportSample.js`.

---

## Key Project Files

- Backend
  - `backend/src/index.js` — app bootstrap
  - `backend/src/models/Sale.js` — sales schema
  - `backend/src/services/csvImportService.js` — streaming/batched importer
  - `backend/scripts/runImportSample.js` — sample/full import runner

- Frontend
  - `frontend/src/services/salesService.js` — API client
  - `frontend/src/hooks/useSalesData.js` — data fetching hook
  - `frontend/src/SalesManagement.jsx` — main page

---

## Troubleshooting

- EADDRINUSE on port 5000: stop the process using the port or change `PORT` in `.env`.
- `ERR_CONNECTION_REFUSED` from frontend: ensure backend is running and `VITE_API_URL` is correct.
- CSV import OOM: use the batched importer and reduce `batchSize`, or increase Node heap for one-off runs.

---

## Next steps / Recommendations

- Add a root-level `dev` script using `concurrently` to launch both frontend and backend together.
- Add a `docker-compose.yml` for local development (backend + mongo + optional frontend preview).
- Add import progress (job queue + progress endpoint) for long-running imports.

---

If you want, I can implement any of the recommended next steps (concurrently script, docker-compose, UI import button). Which would you like me to do next?
