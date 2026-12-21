# Daily Task Manager

A small planner that shows which daily tasks are pending and which are completed.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add tasks (title, short description, due date), show them with their status, update task details, switch status between Pending and Completed, delete tasks and filter by All / Pending / Completed.

## 2. Features implemented

- Add tasks with title (required), description and due date
- Colour-coded status badges (Pending / Completed) and an *Overdue* flag for late pending tasks
- Edit title, description, due date
- One-click *Mark done* / *Reopen* (PATCH status)
- Delete with confirmation
- Filter tabs: All / Pending / Completed
- Summary counts (total, pending, completed, overdue)
- Success messages for add / update / delete

## 3. Technologies and versions

| Layer | Technology |
|---|---|
| Frontend | React 18.3, Vite 5.4, Axios 1.7, plain CSS (responsive) |
| Backend | Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA (Hibernate 6), Jakarta Bean Validation, Maven |
| Database | MySQL 8.x with MySQL Connector/J (managed by Spring Boot) |

## 4. Prerequisites

- JDK 17 or newer (`java -version`) and Maven 3.8+ (`mvn -version`) - or use IntelliJ IDEA's bundled Maven
- Node.js 18+ and npm (`node -v`, `npm -v`)
- MySQL Server 8.x **installed and running** on `localhost:3306`
- A MySQL user (for example `root`) that has privileges on database `daily_task_manager`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
03-Daily-Task-Manager/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── taskmanager/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── TaskController.java
│   │       │               ├── dto/
│   │       │               │   ├── StatusRequest.java
│   │       │               │   ├── TaskRequest.java
│   │       │               │   ├── TaskResponse.java
│   │       │               │   └── TaskSummary.java
│   │       │               ├── entity/
│   │       │               │   ├── Task.java
│   │       │               │   └── TaskStatus.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── TaskRepository.java
│   │       │               ├── service/
│   │       │               │   └── TaskService.java
│   │       │               └── TaskManagerApplication.java
│   │       └── resources/
│   │           └── application.properties
│   ├── .gitignore
│   └── pom.xml
├── database/
│   ├── sample-data.sql
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js
│   │   │   └── taskApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── TaskForm.jsx
│   │   ├── pages/
│   │   │   └── TasksPage.jsx
│   │   ├── styles/
│   │   │   └── app.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 6. MySQL setup

1. Make sure MySQL Server is running (Windows: *Services → MySQL80 → Start*; Linux: `sudo systemctl start mysql`; macOS: `brew services start mysql`).
2. This project uses its **own database**: `daily_task_manager`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS daily_task_manager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/daily_task_manager?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `daily_task_manager` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `TaskManagerApplication` from IntelliJ IDEA / VS Code). When you see `Started TaskManagerApplication`, the API is live at **http://localhost:8080**.

## 9. Run the frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173**. Production build check: `npm run build`.

The API base URL is set in `frontend/.env`:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

Change it only if the backend uses another host/port. Restart `npm run dev` after editing `.env`. CORS for `http://localhost:5173` is configured in `config/CorsConfig.java`.

## 10. REST API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List tasks; optional filter ?status=PENDING or ?status=COMPLETED (omit for all) |
| GET | `/api/tasks/summary` | Counts of total, pending, completed and overdue tasks |
| POST | `/api/tasks` | Add a task (status starts as PENDING) |
| PUT | `/api/tasks/{id}` | Update a task's title, description or due date |
| PATCH | `/api/tasks/{id}/status` | Change status between PENDING and COMPLETED, body: {"status":"COMPLETED"} |
| DELETE | `/api/tasks/{id}` | Delete a task |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add a task titled `Finish record` with tomorrow's date → appears as *Pending*.
2. Submit an empty title → error message.
3. Click **Mark done** → badge turns green and title is struck through; summary counts change.
4. Open the *Pending* and *Completed* tabs → lists are filtered by the backend.
5. Add a task with yesterday's date → *Overdue* badge appears.
6. Edit a task's due date, then delete another task → messages appear and list refreshes.

## 12. Validation rules and business logic

- Title: required, not blank, max 150 characters
- Description: optional, max 500 characters
- Due date: optional, ISO date
- New tasks always start as PENDING (set by the backend)
- Status can only be PENDING or COMPLETED; other values give HTTP 400
- A pending task is *overdue* when its due date is before today (computed by the backend)

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'daily_task_manager'` | Create it first: `CREATE DATABASE daily_task_manager;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `daily_task_manager`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `daily_task_manager`? If you use another user, `GRANT ALL PRIVILEGES ON daily_task_manager.* TO 'user'@'localhost';`.
4. `SHOW VARIABLES LIKE 'port';` equals the port in the JDBC URL?
5. Special characters in the password are fine in `.properties`; do not wrap the password in quotes.
6. Read the **first** "Caused by:" line of the Spring Boot stack trace - it names the real MySQL problem.

## 16. How React, Spring Boot, REST, JPA and MySQL work together

1. The **React** component calls an **Axios** function (`src/api/client.js`) such as `api.get("/...")`.
2. Axios sends an HTTP request (JSON) to the **Spring Boot** REST controller in `controller/`.
3. The controller validates input (`@Valid`) and delegates to a **service** that holds the business rules.
4. The service uses a **Spring Data JPA repository**; **Hibernate** converts entity objects to SQL.
5. **MySQL** stores the rows permanently; the result travels back as JSON and React re-renders the screen.

## 17. Viva preparation

**Q1. Why use PATCH for status?**  
Only one field changes, so PATCH (partial update) is more precise than PUT.

**Q2. Where is the *overdue* flag computed?**  
In `TaskService.toResponse` (backend) using `LocalDate.now()`, so the rule is in one place.

**Q3. How is the status stored in MySQL?**  
As a string (`@Enumerated(EnumType.STRING)`), which stays correct if enum order changes.

**Q4. How does the filter work?**  
`GET /api/tasks?status=PENDING` is bound to the `TaskStatus` enum and calls `findByStatus…`.

**Q5. Why does the response use `TaskResponse` and not the entity?**  
It adds the calculated `overdue` field without changing the table.

**Q6. What validation guarantees the title?**  
`@NotBlank` on `TaskRequest` plus a client-side check in `TaskForm`.

**Q7. What happens when the id does not exist?**  
`NotFoundException` is thrown and returned as HTTP 404 JSON.

**Q8. What are React hooks used here?**  
`useState` for data/UI state, `useEffect` to load data and fill the form, `useCallback` to memoise `load`.
