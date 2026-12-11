# Inventory Management

Fullstack inventory management application with an Express backend and a Vite + React frontend.

## Project Structure

- `backend/` — Express API server
- `frontend/` — Vite + React client

## Setup

1. **Backend**
   ```sh
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Runs on `http://localhost:5000` with `GET /api/health`.

2. **Frontend**
   ```sh
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
   Runs on `http://localhost:5173` and proxies `/api` requests to the backend.
