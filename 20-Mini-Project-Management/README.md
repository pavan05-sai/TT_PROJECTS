# Mini Project Management System

Helps students record their software projects, track progress and see which projects are in progress or completed.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add a project (name, description, start date, deadline), list projects, update details and status, delete projects and filter by Not Started / In Progress / Completed. Validate mandatory fields and show deadlines clearly.

## 2. Features implemented

- Add / edit / delete projects
- Status dropdown per row (PATCH) and filter tabs All / Not Started / In Progress / Completed
- Deadline column with *days left*, *Due today* and *Overdue by N days* badges (calculated by the backend)
- Summary counters per status
- Projects sorted by nearest deadline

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
- A MySQL user (for example `root`) that has privileges on database `mini_project_management`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
20-Mini-Project-Management/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── miniprojects/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── ProjectController.java
│   │       │               ├── dto/
│   │       │               │   ├── ProjectRequest.java
│   │       │               │   ├── ProjectResponse.java
│   │       │               │   ├── ProjectStatusRequest.java
│   │       │               │   └── ProjectSummary.java
│   │       │               ├── entity/
│   │       │               │   ├── ProjectStatus.java
│   │       │               │   └── StudentProject.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── StudentProjectRepository.java
│   │       │               ├── service/
│   │       │               │   └── ProjectService.java
│   │       │               └── MiniProjectApplication.java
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
│   │   │   └── projectApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── ProjectForm.jsx
│   │   ├── pages/
│   │   │   └── ProjectsPage.jsx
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
2. This project uses its **own database**: `mini_project_management`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS mini_project_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/mini_project_management?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `mini_project_management` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `MiniProjectApplication` from IntelliJ IDEA / VS Code). When you see `Started MiniProjectApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/projects` | List projects by deadline; optional filter ?status=NOT_STARTED|IN_PROGRESS|COMPLETED |
| GET | `/api/projects/summary` | Counts of total and per-status projects |
| POST | `/api/projects` | Add a project (name, description, start date, deadline; status defaults to NOT_STARTED) |
| PUT | `/api/projects/{id}` | Update project details and status |
| PATCH | `/api/projects/{id}/status` | Update only the status, body {"status":"IN_PROGRESS"} |
| DELETE | `/api/projects/{id}` | Delete a project |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add `Library App`, start today, deadline in 2 weeks → *Not Started*, *14 day(s) left*.
2. Pick a deadline earlier than the start date → validation error.
3. Change the status dropdown to *In Progress* → counters update; open the *In Progress* tab → project listed.
4. Add a project with a past deadline → *Overdue* badge; mark it *Completed* → badge disappears.
5. Edit a description; delete a project; refresh → data persists.

## 12. Validation rules and business logic

- Project name, start date and deadline required; description optional (max 1000)
- Deadline cannot be before the start date (HTTP 400 + client check)
- Status: NOT_STARTED (default), IN_PROGRESS or COMPLETED
- Overdue = deadline passed and status is not COMPLETED

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'mini_project_management'` | Create it first: `CREATE DATABASE mini_project_management;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `mini_project_management`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `mini_project_management`? If you use another user, `GRANT ALL PRIVILEGES ON mini_project_management.* TO 'user'@'localhost';`.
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

**Q1. How do you calculate days left?**  
`ChronoUnit.DAYS.between(LocalDate.now(), deadline)` in `ProjectService.toResponse`.

**Q2. What does the filter do?**  
`GET /api/projects?status=IN_PROGRESS` → `findByStatus…` in the repository.

**Q3. Why check dates in the service instead of annotations?**  
Bean Validation on single fields cannot compare two fields; the cross-field rule is enforced in `checkDates`.

**Q4. Why `StudentProject` and not `Project` as the entity name?**  
Avoids confusion with generic names and reserved terms; the table is `student_projects`.

**Q5. How does the status default work?**  
If the request has no status, the service sets `NOT_STARTED`.

**Q6. Difference between PUT and PATCH here?**  
PUT updates all details (and optionally status); PATCH updates only the status.

**Q7. How is overdue computed?**  
`status != COMPLETED && daysLeft < 0`.

**Q8. How do tabs filter without reloading the page?**  
The `filter` state changes, `load` (dependent on it) re-runs and fetches filtered data.
