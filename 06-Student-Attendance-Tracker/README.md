# Student Attendance Tracker

A trainer's attendance sheet: choose a date, mark every student Present or Absent and see the totals for that day.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add students (name, roll number); choose a date; mark Present/Absent; display the saved records for the selected date; show present and absent counts. A student may have only one record per date.

## 2. Features implemented

- Add / delete students (unique roll number)
- Date picker - the sheet reloads for the chosen date
- Present / Absent buttons per student; re-marking changes the status
- Totals: present, absent, not marked, total students (calculated by the backend)
- Duplicate protection: database unique key on (student, date) plus a friendly 409 message
- Clear an attendance record to return to *Not marked*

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
- A MySQL user (for example `root`) that has privileges on database `student_attendance_tracker`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
06-Student-Attendance-Tracker/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── attendancetracker/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   ├── AttendanceController.java
│   │       │               │   └── StudentController.java
│   │       │               ├── dto/
│   │       │               │   ├── AttendanceRow.java
│   │       │               │   ├── DailyAttendance.java
│   │       │               │   ├── MarkRequest.java
│   │       │               │   ├── StatusChangeRequest.java
│   │       │               │   └── StudentRequest.java
│   │       │               ├── entity/
│   │       │               │   ├── AttendanceRecord.java
│   │       │               │   ├── AttendanceStatus.java
│   │       │               │   └── Student.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── AttendanceRecordRepository.java
│   │       │               │   └── StudentRepository.java
│   │       │               ├── service/
│   │       │               │   ├── AttendanceService.java
│   │       │               │   └── StudentService.java
│   │       │               └── AttendanceTrackerApplication.java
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
│   │   │   ├── attendanceApi.js
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── StudentForm.jsx
│   │   ├── pages/
│   │   │   └── AttendancePage.jsx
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
2. This project uses its **own database**: `student_attendance_tracker`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS student_attendance_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_attendance_tracker?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `student_attendance_tracker` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `AttendanceTrackerApplication` from IntelliJ IDEA / VS Code). When you see `Started AttendanceTrackerApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/students` | List all students ordered by roll number |
| POST | `/api/students` | Add a student (name and unique roll number) |
| DELETE | `/api/students/{id}` | Delete a student and that student's attendance records |
| GET | `/api/attendance` | Attendance sheet for a date: ?date=2026-10-25 (every student, status and present/absent totals) |
| POST | `/api/attendance` | Mark a student Present or Absent for a date (one record per student per date, else 409) |
| PUT | `/api/attendance/{id}` | Change an existing record's status (PRESENT / ABSENT) |
| DELETE | `/api/attendance/{id}` | Remove an attendance record (student becomes "not marked" for that date) |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add three students.
2. Pick today's date, click **Present** for two students and **Absent** for one → counters show 2 / 1 / 0.
3. Click **Absent** for a Present student → status changes (still one record).
4. Change the date to yesterday → everyone is *Not marked*; change back → today's saved records return.
5. Use the API (e.g. Postman) to POST the same student/date twice → second call returns 409.
6. Click **Clear** → student is *Not marked* again.

## 12. Validation rules and business logic

- Student name and roll number required; roll number unique (stored upper-case)
- Attendance needs studentId, date and status (PRESENT / ABSENT)
- `POST /api/attendance` for a student/date that already has a record → HTTP 409; use `PUT /api/attendance/{id}` to change it
- Unique constraint `uk_student_date (student_id, attendance_date)` guarantees no duplicates even under concurrent requests
- Deleting a student removes that student's attendance records

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'student_attendance_tracker'` | Create it first: `CREATE DATABASE student_attendance_tracker;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `student_attendance_tracker`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `student_attendance_tracker`? If you use another user, `GRANT ALL PRIVILEGES ON student_attendance_tracker.* TO 'user'@'localhost';`.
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

**Q1. How do you prevent two records for the same student and date?**  
A composite unique constraint on `(student_id, attendance_date)` plus an `existsByStudentIdAndAttendanceDate` check in the service.

**Q2. What relationship exists between `Student` and `AttendanceRecord`?**  
Many-to-one: many attendance records belong to one student (`@ManyToOne` + `@JoinColumn(name = "student_id")`).

**Q3. Why return `DailyAttendance` instead of entities?**  
It combines students and records (including students not yet marked) and the totals in one response.

**Q4. Why `@Transactional(readOnly = true)` on `forDate`?**  
It signals a read-only transaction and keeps the session open while mapping records.

**Q5. How is the date passed to the API?**  
As the query parameter `?date=yyyy-MM-dd`, parsed with `@DateTimeFormat(iso = ISO.DATE)`.

**Q6. How does the UI choose POST or PUT?**  
If the row already has an `attendanceId` it calls PUT (change), otherwise POST (create).

**Q7. What happens to attendance when a student is deleted?**  
`deleteByStudentId` removes the child rows first so no foreign-key violation occurs.

**Q8. How are present/absent totals computed?**  
Counted in `AttendanceService.forDate` from the saved records of that date.

**Q9. Why is the roll number upper-cased?**  
To avoid duplicates that differ only by letter case.
