# Student Record Management System

A record-keeping tool for trainers / college staff to maintain student details and marks.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add students (name, roll number, branch, marks), display them in a table, edit and delete them, search by roll number and show the total number of registered students. Roll numbers must be unique and marks must be 0-100.

## 2. Features implemented

- Add / edit / delete students
- Table of all students with colour-coded marks
- Search by roll number (partial, case-insensitive) with a *no student found* message
- Live total student count and average marks
- Duplicate roll-number protection (HTTP 409) and marks validation (HTTP 400)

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
- A MySQL user (for example `root`) that has privileges on database `student_record_management`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
02-Student-Record-Management/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── studentrecords/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── StudentController.java
│   │       │               ├── dto/
│   │       │               │   ├── StudentRequest.java
│   │       │               │   └── StudentStats.java
│   │       │               ├── entity/
│   │       │               │   └── Student.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── StudentRepository.java
│   │       │               ├── service/
│   │       │               │   └── StudentService.java
│   │       │               └── StudentRecordApplication.java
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
│   │   │   └── studentApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── StudentForm.jsx
│   │   ├── pages/
│   │   │   └── StudentsPage.jsx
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
2. This project uses its **own database**: `student_record_management`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS student_record_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_record_management?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `student_record_management` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `StudentRecordApplication` from IntelliJ IDEA / VS Code). When you see `Started StudentRecordApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/students/search` | Search students by roll number (partial match): ?roll=21CS |
| GET | `/api/students/stats` | Total number of registered students and average marks |
| GET | `/api/students/{id}` | Get one student by id |
| POST | `/api/students` | Add a student (roll number must be unique, marks 0-100) |
| PUT | `/api/students/{id}` | Update a student's details |
| DELETE | `/api/students/{id}` | Delete a student record |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add `Asha`, roll `22CS101`, branch `CSE`, marks `88` → appears in the table, count becomes 1.
2. Add another student with roll `22cs101` → error: roll number already exists.
3. Enter marks `101` (or `-1`) → validation message, nothing saved.
4. Search `22CS` → matching students only; search `ZZZ` → *No student found* message.
5. Edit a student and change the marks → table updates; delete a student → count decreases.
6. Restart the backend → records remain (MySQL).

## 12. Validation rules and business logic

- Name, roll number and branch: required, not blank
- Roll number: unique (stored trimmed and upper-case; DB unique constraint + service check)
- Marks: whole number between 0 and 100
- Updating a student to another student's roll number is rejected with a conflict message

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'student_record_management'` | Create it first: `CREATE DATABASE student_record_management;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `student_record_management`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `student_record_management`? If you use another user, `GRANT ALL PRIVILEGES ON student_record_management.* TO 'user'@'localhost';`.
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

**Q1. How do you guarantee unique roll numbers?**  
Two layers: `unique = true` on the column (database constraint) and `existsByRollNumber` in the service for a friendly 409 message.

**Q2. Where is the marks range validated?**  
`@Min(0) @Max(100)` on the request DTO (backend) and in `StudentForm.jsx` (frontend UX).

**Q3. Difference between `@NotNull`, `@NotEmpty`, `@NotBlank`?**  
`@NotNull` rejects null; `@NotEmpty` also empty strings; `@NotBlank` also whitespace-only strings.

**Q4. How is the roll-number search implemented?**  
Derived query `findByRollNumberContainingIgnoreCaseOrderByRollNumberAsc` (SQL `LIKE`).

**Q5. What does `@GeneratedValue(IDENTITY)` do?**  
Uses MySQL `AUTO_INCREMENT` for the primary key.

**Q6. What is the role of `@Transactional`?**  
Wraps service methods in a DB transaction so changes commit together or roll back on error.

**Q7. How is the total count produced?**  
`GET /api/students/stats` uses `repository.count()` and an average JPQL query.

**Q8. Which HTTP status is used for a duplicate roll number?**  
409 Conflict via `ConflictException` handled by `GlobalExceptionHandler`.

**Q9. How does React know to refresh the table?**  
After every successful call `load()` re-fetches the list and updates state, which re-renders the component.
