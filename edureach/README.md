# EduReach

Affordable online learning platform optimized for rural students. Monorepo with frontend (Next.js), backend (Express + TypeScript), and ML microservice (Flask).

## Structure

- `frontend/` Next.js app with PWA for offline lessons
- `backend/` Express TypeScript API (MongoDB + JWT)
- `ml/` Flask recommendation microservice
- `docker-compose.yml` Local dev environment with MongoDB

## Quickstart (Dev)

1. Copy envs:
   - `cp frontend/.env.example frontend/.env.local`
   - `cp backend/.env.example backend/.env`
   - `cp ml/.env.example ml/.env` (optional)

2. Start with Docker (recommended):
   - `docker compose up --build`

3. Manual dev:
   - Frontend: `cd frontend && npm install && npm run dev`
   - Backend: `cd backend && npm install && npm run dev`
   - ML: `cd ml && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && flask --app app.py run --port 5001`

## Goals

- Lightweight UI, offline-first lessons (PWA)
- Modular features: auth, courses, lessons, quizzes, progress, forum, admin
- AI recommendations from progress

## Roadmap

- Phase 1: Scaffolds and placeholders
- Phase 2: Implement APIs + client integration
- Phase 3: Offline lesson packaging & downloads
- Phase 4: Analytics and admin tools