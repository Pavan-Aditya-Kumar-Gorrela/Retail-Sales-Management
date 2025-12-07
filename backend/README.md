# Retail Sales Management System - Backend

This backend serves the Retail Sales Management frontend application. It provides RESTful APIs for managing sales transactions, customers, products, and analytics.

## Project Structure

```
src/
├── controllers/          # Request handlers and business logic
│   ├── salesController.js       # Sales endpoints
│   ├── customersController.js   # Customer endpoints
│   ├── productsController.js    # Product endpoints
│   └── analyticsController.js   # Analytics endpoints
├── models/               # MongoDB schemas
│   ├── Sale.js
│   ├── Customer.js
│   └── Product.js
# Retail Sales Management — Backend

This repository contains the Express + Mongoose backend for the Retail Sales Management application. It exposes RESTful APIs for sales, customers, products and analytics and includes a memory-safe CSV import utility for large datasets.

---

## Quick start

Prerequisites:
- Node.js 18+ (LTS recommended)
- MongoDB running locally or accessible via connection string

Install dependencies:

```powershell
cd "c:\Users\user\Retail Sales Management\backend"
npm install
```

Copy environment variables and update as needed:

```powershell
copy .env.example .env
# then edit .env to set MONGODB_URI and PORT
```

Run in development (nodemon):

```powershell
npm run dev
```

Production:

```powershell
npm start
```

The API base URL is: `http://localhost:5000/api` (when running locally with default `PORT=5000`).

---

## Project layout

Key folders and files:

- `src/index.js` — app entry, middleware and route registration
- `src/controllers/` — request handlers (sales, customers, products, analytics, import)
- `src/models/` — Mongoose schemas (`Sale`, `Customer`, `Product`)
- `src/routes/` — Express routes
- `src/services/` — services such as CSV import
- `src/utils/` — helpers: `database.js`, `errorHandler.js`, validation/format utilities

---

## CSV Import (large datasets)

This backend includes a streaming, batched CSV import service to ingest large CSV files without exhausting Node's heap. A sample script is provided at `scripts/runImportSample.js`.

To run a full import from the repository CSV (example):

```powershell
cd "c:\Users\user\Retail Sales Management\backend"
node scripts/runImportSample.js
```

The import uses `Sale.bulkWrite` in batches (default batch size 500). You can adjust `batchSize` in the script or call the HTTP import endpoint and pass `batchSize` in the request body.

Short-term troubleshooting:
- If you see "JavaScript heap out of memory", increase Node's heap when running one-off imports:

```powershell
node --max-old-space-size=4096 scripts/runImportSample.js
```

---

## API overview

Base URL: `/api`

Sales endpoints
- `GET /api/sales` — list sales with filters, sorting and pagination (query params: `page`, `limit`, `sortBy`, `sortOrder`, `searchTerm`, `customerRegion`, `productCategory`, `startDate`, `endDate`, etc.)
- `GET /api/sales/:id` — fetch sale by id
- `POST /api/sales` — create sale
- `PUT /api/sales/:id` — update sale
- `DELETE /api/sales/:id` — delete sale
- `GET /api/sales/summary` — aggregated metrics

Import endpoints
- `POST /api/import/run` — trigger a server-side CSV import. Body: `{ path?: string, batchSize?: number }`.

Customers, Products and Analytics endpoints follow the standard REST patterns and are registered under `/api/customers`, `/api/products`, `/api/analytics`.

Responses follow this common structure:

Success example:

```json
{
  "success": true,
  "data": { /* payload */ },
  "pagination": { /* optional */ }
}
```

Error example:

```json
{
  "success": false,
  "message": "Error description",
  "errors": { /* field errors */ }
}
```

---

## Environment variables

- `PORT` — server port (default 5000)
- `MONGODB_URI` — MongoDB connection string (e.g. `mongodb://localhost:27017/retail-sales`)
- Any other variables are documented in `.env.example`

---

## Development tips

- Start MongoDB locally during development.
- Use the `scripts/runImportSample.js` to test CSV import on a subset or full file.
- If you want to run frontend + backend together, consider adding a root-level `package.json` script using `concurrently`.

---

## Troubleshooting

- EADDRINUSE on port 5000: another process is using the port — stop that process or change `PORT` in `.env`.
- Connection refused from frontend: ensure backend is running and CORS is enabled (this project sets `cors()` by default).
- Import OOM: switch to batched import (already implemented) or run Node with `--max-old-space-size` for one-off imports.

---

If you want, I can add a short `DEV.md` with example curl commands for each endpoint, or add a `docker-compose.yml` to run MongoDB + backend together. Let me know which you prefer.

---

License: ISC
