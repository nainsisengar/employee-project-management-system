# API reference
Base URL: `http://localhost:5000/api`. Protected routes require `Authorization: Bearer <JWT>`.
- `POST /auth/login` with `{email,password}`; `GET /auth/me`.
- Employees: `GET /employees?search=&page=1&limit=50`, `POST /employees` (Admin), `GET/PUT /employees/:id` (Admin/Manager), `DELETE /employees/:id` (Admin). Required create fields: name, email, department, designation. Optional password creates linked login.
- Projects: `GET /projects`; `POST /projects` (Admin/Manager; name and manager required); `GET/PUT /projects/:id`; `DELETE /projects/:id` (Admin).
- Tasks: `GET /tasks`; `POST /tasks` (Admin/Manager; title, project, assignedTo required); `PUT /tasks/:id` (assigned Employee can update status/comment); `DELETE /tasks/:id` (Admin/Manager).
- Dashboard: `GET /dashboard/stats`.
Errors return JSON `{message}`. Use dummy data.
