
 # Retail Sales Management — Frontend

This is the React + Vite frontend for the Retail Sales Management application. It fetches sales data from the backend API and provides UI for filtering, pagination, and basic analytics.

## Quick start

Prerequisites:
- Node.js 18+ (LTS recommended)

Install dependencies and start the dev server:

```powershell
cd "c:\Users\user\Retail Sales Management\frontend"
npm install
npm run dev
```

Open the app in your browser at the URL printed by Vite (commonly `http://localhost:5173/` or `http://localhost:5174/`).

## Environment

The frontend uses Vite environment variables. Create a `.env.local` in the `frontend/` folder or set environment variables in your shell.

- `VITE_API_URL` — base API URL for the backend (default: `http://localhost:5000/api`).

Example `.env.local`:

```
VITE_API_URL=http://localhost:5000/api
```

After changing `.env.local` you may need to restart the dev server.

## Available scripts

- `npm run dev` — start the Vite dev server (HMR)
- `npm run build` — build production assets into `dist/`
- `npm run preview` — preview the built app locally
- `npm run lint` — run ESLint

## API integration

The frontend calls the backend sales API to get paginated, filtered sales. Key endpoints used:

- `GET /api/sales` — accepts query params: `page`, `limit`, `sortBy`, `sortOrder`, `searchTerm`, `customerRegion`, `productCategory`, `startDate`, `endDate`, etc.
- `GET /api/sales/summary` — aggregated metrics for dashboard

The API base URL is taken from `VITE_API_URL`. If the backend is running at `http://localhost:5000`, the default env value works without changes.

## Key frontend files

- `src/services/salesService.js` — API client used by hooks/components
- `src/hooks/useSalesData.js` — data loader hook that fetches sales and exposes `sales`, `loading`, `error`, `pagination`, and `loadSales`.
- `src/SalesManagement.jsx` — main page that wires filters, pagination, and metrics.
- `src/components/` — UI components (table, filters, pagination, sidebar, header, etc.)

## Development tips

- Ensure the backend is running before opening the frontend so initial fetches do not fail with `ERR_CONNECTION_REFUSED`.
- Vite sometimes alters dev port; check the Local URL printed by `npm run dev`.
- Common issues:
	- CORS / connection refused: confirm backend is running and `VITE_API_URL` points to it.
	- Missing keys warning in React lists: each mapped child must have a unique `key` prop (we use `transactionId`/`_id` fallbacks).

## Testing the integration

1. Start backend: `cd backend && npm run dev` (ensure MongoDB is available).
2. Start frontend: `cd frontend && npm run dev`.
3. Visit the local Vite URL and verify sales load in the table.

## Optional improvements

- Add a single `dev` script at repo root using `concurrently` to start both frontend and backend together.
- Add a file-upload UI that posts CSV files to the backend import endpoint (`POST /api/import/run`).
- Add visual import progress reporting via WebSocket or polling.

---

If you'd like, I can add a `DEV.md` with curl examples for the backend and a root-level script to run both servers in one command. Would you like that?
