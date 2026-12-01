# Agrove — Digital Farm Management & Advisory Portal

Full-stack MERN application organized into separate `frontend/` and `backend/` packages.

## Project Structure

- `backend/` — Node.js (ESM) + Express + MongoDB REST API (`/api/v1`)
- `frontend/` — React + Vite client application

## Running Locally

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5000` (auto-falls back to in-memory MongoDB and seeds demo data when local MongoDB is unavailable).

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.
