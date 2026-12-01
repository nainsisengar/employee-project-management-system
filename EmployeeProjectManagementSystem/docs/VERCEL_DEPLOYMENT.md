# Deploy PeopleFlow on Vercel (two Vercel projects)

The app has a React/Vite frontend and an Express/MongoDB API. Deploy them as two projects in the same Vercel account. MongoDB Atlas remains the database.

## 1. Prepare MongoDB Atlas

1. In Atlas, create a database user (username + password). This is separate from your Atlas website login.
2. In **Network Access**, add the IP access rule required by your deployment. For a quick Vercel serverless setup, Atlas may require `0.0.0.0/0` because Vercel outbound IPs are not fixed on all plans. This allows network-level access from any IP, so use a strong unique database password, least-privilege database permissions, and consider Vercel Secure Compute/static egress for a restricted production allowlist.
3. Copy the Node.js driver connection string. Replace `<password>` with the database user's password and add `/employee_project_management` before any query string. URL-encode reserved characters in the password.
4. Keep the URI private. Never commit it to GitHub or paste it into source code.

## 2. Deploy the API first

1. Push this repository to a private GitHub repository (or use a public repository only after confirming no secrets are present).
2. In Vercel, choose **Add New → Project**, import the repository.
3. Set **Root Directory** to `backend`.
4. Framework preset: **Other**. Build command: leave blank. Output directory: leave blank. Install command: `npm install`.
5. Add Environment Variables:
   - `MONGO_URI` = your complete Atlas connection URI
   - `JWT_SECRET` = a long random secret (at least 32 random bytes)
   - `JWT_EXPIRES_IN` = `1d`
   - `CLIENT_URL` = temporary `http://localhost:5173` (replace after frontend deployment)
   - `NODE_ENV` = `production`
6. Deploy. Copy the API domain, e.g. `https://your-api-project.vercel.app`.
7. Test `https://your-api-project.vercel.app/api/health`. It should return JSON with `status: ok` and `database: connected`.

## 3. Deploy the React frontend

1. In Vercel, choose **Add New → Project** and import the same repository again as a second project.
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Add Environment Variable:
   - `VITE_API_URL` = `https://your-api-project.vercel.app/api` (replace with the API domain from step 2)
5. Deploy and copy the frontend domain, e.g. `https://your-frontend-project.vercel.app`.

## 4. Allow the frontend in the API CORS list

1. Open the API Vercel project → Settings → Environment Variables.
2. Set `CLIENT_URL` to the exact frontend origin, e.g. `https://your-frontend-project.vercel.app` (no trailing slash). Add additional comma-separated origins only if needed.
3. Redeploy the API so the new value takes effect.

## 5. Create demo records

Run the seed script once from your local machine, with `backend/.env` containing the same Atlas `MONGO_URI`:

```bash
cd backend
npm install
npm run seed
```

Demo logins created by the seed script:

- Admin: `admin@example.com` / `Admin123!`
- Manager: `manager@example.com` / `Manager123!`
- Employee: `employee@example.com` / `Employee123!`

These are public demo credentials. Use them only with dummy data in a demo database. Do not use these passwords for real accounts. Change/remove demo accounts before any real use.

## 6. Smoke test

- Sign in using each role.
- Check dashboard metrics.
- Create an employee, project, and task.
- Confirm employees only see their assigned tasks.
- Check mobile layout and browser console/network errors.

## Troubleshooting

- `database: disconnected` / server error: verify `MONGO_URI`, database user password, Atlas Network Access, and that the database name is included in the URI.
- CORS error: `CLIENT_URL` must exactly match the deployed frontend origin; redeploy API after changing it.
- 404 from API: confirm the API Vercel project's Root Directory is `backend` and that `backend/api/[...path].js` is included.
- Frontend calling localhost: confirm `VITE_API_URL` is set on the frontend Vercel project and redeploy the frontend.

## Security notes

This is an assessment MVP, not production HR software. Use dummy data. Add rate limiting, stronger audit logging, automated tests, and an appropriate Atlas network egress strategy before production. Never commit `.env`, credentials, or private keys.
