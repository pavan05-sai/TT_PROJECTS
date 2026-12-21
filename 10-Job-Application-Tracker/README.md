# Job Application Tracker

Helps a student or job seeker remember which companies they applied to and how far each application has progressed.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add applications (company, role, date, status), list them, update status to Applied / Interview / Selected / Rejected, filter by status and show the total number of applications.

## 2. Features implemented

- Add / edit / delete applications
- Status dropdown in every row (PATCH) with coloured badges
- Filter by status
- Total applications plus a count for every status
- Newest applications first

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
- A MySQL user (for example `root`) that has privileges on database `job_application_tracker`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
10-Job-Application-Tracker/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── jobtracker/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── JobController.java
│   │       │               ├── dto/
│   │       │               │   ├── JobRequest.java
│   │       │               │   ├── JobStatusRequest.java
│   │       │               │   └── JobSummary.java
│   │       │               ├── entity/
│   │       │               │   ├── ApplicationStatus.java
│   │       │               │   └── JobApplication.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── JobApplicationRepository.java
│   │       │               ├── service/
│   │       │               │   └── JobService.java
│   │       │               └── JobTrackerApplication.java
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
│   │   │   └── jobApi.js
│   │   ├── components/
│   │   │   ├── JobForm.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── JobsPage.jsx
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
2. This project uses its **own database**: `job_application_tracker`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS job_application_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/job_application_tracker?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `job_application_tracker` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `JobTrackerApplication` from IntelliJ IDEA / VS Code). When you see `Started JobTrackerApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/applications` | List applications (newest first); optional filter ?status=APPLIED|INTERVIEW|SELECTED|REJECTED |
| GET | `/api/applications/summary` | Total applications recorded, count for the filter and counts per status |
| POST | `/api/applications` | Add an application (status defaults to APPLIED) |
| PUT | `/api/applications/{id}` | Edit application details |
| PATCH | `/api/applications/{id}/status` | Update only the status, body {"status":"INTERVIEW"} |
| DELETE | `/api/applications/{id}` | Delete an application |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add `TCS`, `Java Developer`, today, `Applied` → listed; *Total applications* = 1.
2. Leave company empty → validation message.
3. Change the status dropdown of a row to *Interview* → badge and counters update.
4. Pick *Interview* in the filter → only interview applications are shown.
5. Delete an application → total decreases.

## 12. Validation rules and business logic

- Company name and job role: required, not blank
- Application date: required and not in the future
- Status must be APPLIED, INTERVIEW, SELECTED or REJECTED (defaults to APPLIED)
- Unknown id → HTTP 404

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'job_application_tracker'` | Create it first: `CREATE DATABASE job_application_tracker;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `job_application_tracker`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `job_application_tracker`? If you use another user, `GRANT ALL PRIVILEGES ON job_application_tracker.* TO 'user'@'localhost';`.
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

**Q1. Why is status an enum?**  
Only four values are valid; an enum prevents invalid states and is stored as readable text.

**Q2. Which verb changes the status and why?**  
PATCH `/api/applications/{id}/status` because only one field changes.

**Q3. How is the total computed?**  
`GET /api/applications/summary` uses `repository.count()` and `countByStatus` for each status.

**Q4. How does the filter work?**  
`?status=INTERVIEW` is converted to the enum and `findByStatus…` is called.

**Q5. What does `@PastOrPresent` do?**  
Rejects dates in the future for the application date.

**Q6. Why use a DTO with an optional status?**  
New applications default to APPLIED while edits can include a status.

**Q7. How does the dropdown update the UI?**  
`onChange` calls the API, then `load()` refreshes the list and counters.

**Q8. What does `JpaRepository` give you?**  
Ready-made CRUD methods such as `save`, `findById`, `findAll`, `count`, `delete`.
