# Employee & Project Management System
Assessment MVP built with React + Node.js/Express + MongoDB (MERN option from the assignment).

## Features
JWT login; Admin/Manager/Employee roles; employee, project and task management; task priority/status/comments; dashboard metrics; responsive React UI; JavaScript, SQL, Java, .NET and AWS exercises.

## Run
Prerequisites: Node.js 20+, npm, MongoDB local or Atlas.

Backend:
```bash
cd backend
cp .env.example .env
# Set MONGO_URI and a long random JWT_SECRET in .env
npm install
npm run seed
npm run dev
```
Frontend in a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. API at http://localhost:5000.

Demo accounts:
- admin@example.com / Admin123!
- manager@example.com / Manager123!
- employee@example.com / Employee123!

Demo credentials are for local use only. Change them before deployment. Seed only runs on an empty database.

## Deploy on Vercel

Follow [`docs/VERCEL_DEPLOYMENT.md`](docs/VERCEL_DEPLOYMENT.md). Deploy `backend` and `frontend` as two separate Vercel projects, then set `VITE_API_URL` and `CLIENT_URL`.

## Submission
See `docs/API.md`, `docs/DEPLOYMENT.md`, `postman/collection.json`, and `exercises/`. Deployment is not performed; it requires your cloud account, database and secrets. Use dummy data only.

## Important
This is an assessment MVP, not production HR software. Review and understand all code, customize it, test it, and disclose AI assistance as required by the assignment. Production hardening should include rate limiting, refresh token rotation, audit logs, automated tests and monitoring.
