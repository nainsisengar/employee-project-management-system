-- Schema: Employees(employee_id,name,department_id); Departments(department_id,department_name);
-- EmployeeProjects(employee_id,project_id); Tasks(task_id,assigned_employee_id,status)
-- (a) Employees with department names
SELECT e.employee_id,e.name,d.department_name FROM Employees e JOIN Departments d ON d.department_id=e.department_id;
-- (b) Employee count per department, including empty departments
SELECT d.department_name,COUNT(e.employee_id) AS employee_count FROM Departments d LEFT JOIN Employees e ON e.department_id=d.department_id GROUP BY d.department_id,d.department_name;
-- (c) Employees not assigned to a project
SELECT e.employee_id,e.name FROM Employees e LEFT JOIN EmployeeProjects ep ON ep.employee_id=e.employee_id WHERE ep.employee_id IS NULL;
-- (d) Top five by completed tasks (MySQL/PostgreSQL)
SELECT e.employee_id,e.name,COUNT(t.task_id) AS completed_tasks FROM Employees e JOIN Tasks t ON t.assigned_employee_id=e.employee_id WHERE t.status='Completed' GROUP BY e.employee_id,e.name ORDER BY completed_tasks DESC LIMIT 5;
-- SQL Server: replace LIMIT 5 with OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY.
