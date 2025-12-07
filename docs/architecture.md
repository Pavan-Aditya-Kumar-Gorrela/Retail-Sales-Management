**Project Architecture**

- **Purpose:** High-level design and operational notes for the Retail Sales Management application (frontend + backend + data ingestion). This document explains components, data flow, key models, import strategy, deployment options, scaling considerations, and troubleshooting tips.

**System Overview**

- **Frontend:** React + Vite single-page application located in `frontend/`. Responsible for UI (filters, table, metrics) and calling backend APIs for data. Uses `src/services/salesService.js` to communicate with the backend API (`VITE_API_URL`).
- **Backend:** Node.js + Express server located in `backend/src/`. Exposes REST APIs under `/api` and handles CSV imports, validation, and persistence to MongoDB via Mongoose models in `backend/src/models/`.
- **Database:** MongoDB (document store). Primary collection: `Sale`. Optional collections: `Customer`, `Product` (for normalized lookups if required).
- **Data Ingest:** Streaming, batched CSV importer implemented in `backend/src/services/csvImportService.js` and a convenience script at `backend/scripts/runImportSample.js`.

**Component Diagram (textual)**

Frontend (browser)
  ↓ HTTP/JSON
Backend Express API (node)
  - Routes: `/api/sales`, `/api/customers`, `/api/products`, `/api/analytics`, `/api/import`
  - Controllers → Services (import, business logic)
  ↓ Mongoose
MongoDB (data storage)

Additionally:
- CSV files stored on disk or uploaded directly to the server (import endpoint supports server-side path or uploaded files can be added later).

**Key Files & Responsibilities**

- `frontend/`:
  - `src/services/salesService.js`: API client used by hooks and components.
  - `src/hooks/useSalesData.js`: data-loading hook responsible for fetching sales and exposing `sales`, `loading`, `error`, `pagination`, and `loadSales`.
  - `src/SalesManagement.jsx`: main UI page wiring filters, metrics, and table.

- `backend/`:
  - `src/index.js`: app entry, middleware, CORS, route mounting.
  - `src/models/Sale.js`: primary Mongoose schema for sales transactions.
  - `src/services/csvImportService.js`: streaming parser + batched `bulkWrite` importer.
  - `src/controllers/importController.js`: HTTP import controller that calls the importer.
  - `scripts/runImportSample.js`: helper script to create a small sample/perform full import.

**Data Model (summary)**

- `Sale` document (representative fields):
  - `transactionId` (string, unique)
  - `date` (Date)
  - `externalCustomerId`, `customerName`, `phoneNumber`, `gender`, `age`, `customerRegion`, `customerType`
  - `externalProductId`, `productName`, `brand`, `productCategory`, `tags` (array)
  - `quantity`, `pricePerUnit`, `discountPercentage`, `totalAmount`, `finalAmount`
  - `paymentMethod`, `orderStatus`, `deliveryType`, `storeId`, `storeLocation`
  - `employeeId`, `employeeName`

**API Surface (high level)**

- `GET /api/sales`: list sales (supports query params `page`, `limit`, `sortBy`, `sortOrder`, `searchTerm`, `customerRegion`, `productCategory`, `startDate`, `endDate`, `tags`, etc.)
- `GET /api/sales/:id`: single sale
- `POST /api/sales`: create sale
- `PUT /api/sales/:id`: update sale
- `DELETE /api/sales/:id`: delete sale
- `GET /api/sales/summary`: aggregated metrics
- `POST /api/import/run`: run CSV import (body: `{ path?: string, batchSize?: number }`)

All endpoints return consistent JSON with `success`, `data`, and optional `pagination` fields.

**CSV Import Design**

- The importer uses `csv-parse` streaming and constructs batched `bulkWrite` operations for Mongoose to limit memory usage.
- Default batch size: 500 (configurable). Batches are flushed to MongoDB with `{ ordered: false }` to maximize throughput and continue on per-document errors.
- Upserts are done by `transactionId` to avoid duplicates (import service prepares `updateOne` operations with `upsert: true`).
- For very large imports, run Node with increased heap (e.g., `--max-old-space-size=4096`) only as a last resort; prefer streaming + batching.

**Frontend–Backend Interaction**

- Frontend builds queries and calls `GET /api/sales` with query params for pagination, sorting, filtering.
- Backend returns a `pagination` object with `currentPage`, `totalPages`, `totalRecords`, `recordsPerPage`.
- Frontend uses `pagination` and `sales` to render table/pagination and metrics.

**Operational / Deployment Notes**

- Local development:
  - Start MongoDB locally.
  - Run backend: `cd backend && npm run dev` (nodemon) — ensure port in `.env` (default 5000).
  - Run frontend: `cd frontend && npm run dev` — Vite will print the local URL.

- Production deployment options:
  - Docker compose: containerize `backend`, `frontend` (built static files), and `mongo`.
  - Deploy backend to Node-capable host (Heroku, AWS ECS, DigitalOcean App Platform) and frontend static assets to a CDN (Netlify, Vercel, S3+CloudFront).

- Environment variables: `PORT`, `MONGODB_URI`, others in `.env.example`.

**Scaling & Performance**

- Read-heavy patterns: add MongoDB indexes (already added for `date`, `customerId`, `productId`, `customerRegion`, `orderStatus`). Consider compound indexes for common filter combinations.
- For large datasets, use pagination with database-side `skip/limit` (current implementation). For very large offsets, consider cursor-based pagination.
- Consider caching frequent/expensive analytics results (Redis) and pre-aggregations for dashboards.

**Monitoring & Observability**

- Logs: console logs (dev). Recommend adding structured logging (winston/pino) for production.
- Health endpoint: `GET /api/health` returns service status for readiness checks.
- Metrics: expose request duration and error rates; integrate with Prometheus/Grafana or cloud provider monitoring.

**Security Considerations**

- Sanitize and validate all incoming CSV and API payloads (`src/utils/validation.js`).
- Enable CORS only for allowed origins in production.
- If authentication is needed, add JWT-based auth and protect write endpoints (create/update/delete/import).
- Rate-limit sensitive endpoints to avoid abuse (e.g., import endpoint).

**Troubleshooting**

- `EADDRINUSE` on port 5000: another process is using the port — either kill the process or change `PORT` in `.env`.
- `ERR_CONNECTION_REFUSED` in frontend: ensure backend is running and VITE_API_URL is correct.
- Import OOM errors: prefer batched streaming; raise Node heap only for one-off runs.

**Next Improvements (prioritized)**

1. Add file-upload endpoint and UI for CSV uploads (stream directly to import service).
2. Add backend job queue (BullMQ/Redis) for long-running imports and tracking progress.
3. Add authentication + role-based access for import and admin operations.
4. Add CI pipeline with lint/build/test steps and optional Docker image build.
5. Add monitoring, structured logs, and alerting.

---

Document maintained by the engineering agent. Update as you change the codebase or deployment model.
