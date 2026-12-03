# Agrove — Digital Farm Management & Advisory Portal

Full-stack MERN application organized into separate `frontend/` and `backend/` packages, with end-to-end Role-Based Access Control (`farmer`, `advisor`, `admin`).

## Project Structure

- `backend/` — Node.js (ESM) + Express 4 + Mongoose 8 REST API (`/api/v1`)
- `frontend/` — React 19 + Vite + React Router 7 + Axios client application

## Running Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000` (auto-falls back to in-memory MongoDB and populates dev-only demo data when `NODE_ENV !== 'production'` and the database is empty).

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173` (Vite proxies `/api` to `127.0.0.1:5000`).

## Roles & Capabilities

| Area | Farmer | Advisor | Admin |
|---|---|---|---|
| Own fields, activities, timeline, yield, weather, CSV exports | Yes | No | Read-only API (no farmer UI) |
| Advisory Hub (browse published advisories) | Contextual to own fields | All published (filterable) | All published (filterable) |
| Admin Advisory Portal (all items incl. drafts) | No | View all, create drafts, edit own | Full manage, publish/unpublish, delete |
| Admin Users Role Management | No | No | Promote/demote (`farmer` ↔ `advisor`) |

## Dev-Only Seeded Accounts
In development (`NODE_ENV !== 'production'`), `backend/src/seeds/autoSeed.js` populates dev-only accounts (`ramesh.farmer@agrove.org`, `priya.farmer@agrove.org`, `sunita.advisor@agrove.org`, `admin@agrove.org`). Inspect `backend/src/seeds/autoSeed.js` locally for dev credentials; auto-seeding is disabled in production.

If your database already contains accounts created via self-registration (which always sets `role: "farmer"`), promote an admin or advisor account non-destructively from `backend/`:
```bash
npm run role -- --list
npm run role -- <email> <farmer|advisor|admin>
```

## Production Deployment Notes
- Set `NODE_ENV=production`.
- Set a strong non-default `JWT_SECRET` (startup fails if missing or left as the dev default).
- Set `CLIENT_ORIGIN` to your exact frontend origin(s).
- Weather forecasts use [Open-Meteo](https://open-meteo.com/) (keyless; free tier is for non-commercial use).
