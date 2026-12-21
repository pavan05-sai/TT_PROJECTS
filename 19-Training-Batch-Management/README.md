# Training Batch Management System

A trainer organises training batches and maintains the students enrolled in each batch.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Create batches (batch name, course, start date); add students (name, roll number) to a batch; show batches with their students; search a student by roll number; show the number of students per batch. Roll numbers must not repeat within a batch.

## 2. Features implemented

- Create / delete batches (unique batch name)
- Each batch card lists its students and a student-count badge
- Add / remove students inside a batch
- Roll-number search across all batches (shows which batch the student is in)
- Same roll number may exist in different batches but not twice in one batch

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
- A MySQL user (for example `root`) that has privileges on database `training_batch_management`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
19-Training-Batch-Management/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── trainingbatch/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── BatchController.java
│   │       │               ├── dto/
│   │       │               │   ├── BatchRequest.java
│   │       │               │   ├── BatchResponse.java
│   │       │               │   ├── StudentRequest.java
│   │       │               │   └── StudentView.java
│   │       │               ├── entity/
│   │       │               │   ├── Batch.java
│   │       │               │   └── BatchStudent.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── BatchRepository.java
│   │       │               │   └── BatchStudentRepository.java
│   │       │               ├── service/
│   │       │               │   └── BatchService.java
│   │       │               └── TrainingBatchApplication.java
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
│   │   │   ├── batchApi.js
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── BatchCard.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── BatchesPage.jsx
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
2. This project uses its **own database**: `training_batch_management`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS training_batch_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/training_batch_management?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `training_batch_management` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `TrainingBatchApplication` from IntelliJ IDEA / VS Code). When you see `Started TrainingBatchApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/batches` | List batches with their students and student count |
| POST | `/api/batches` | Create a batch (batch name, course name, start date) |
| DELETE | `/api/batches/{id}` | Delete a batch and its students |
| POST | `/api/batches/{batchId}/students` | Add a student (name, roll number) to a batch; duplicate roll number in the same batch returns 409 |
| DELETE | `/api/students/{studentId}` | Remove a student from their batch |
| GET | `/api/students/search` | Search students by roll number across all batches: ?roll=22CS |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Create `FSD-Batch-1`, course `Full Stack Java`, a start date.
2. Add `Asha` / `22CS101` → batch badge shows 1 student; add `Rahul` / `22CS102` → 2.
3. Add `22cs101` to the same batch → duplicate error. Add it to another batch → allowed.
4. Search `22CS101` → shows the student and their batch; search `999` → *No student found*.
5. Remove a student → count decreases; delete a batch → batch disappears.

## 12. Validation rules and business logic

- Batch name, course name, start date required; batch name unique (case-insensitive)
- Student name and roll number required; roll number stored upper-case
- Unique constraint `uk_batch_roll (batch_id, roll_number)` + service check → HTTP 409 for duplicates in the same batch
- Search needs a non-empty roll number; no match shows *No student found*
- Deleting a batch removes its students

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'training_batch_management'` | Create it first: `CREATE DATABASE training_batch_management;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `training_batch_management`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `training_batch_management`? If you use another user, `GRANT ALL PRIVILEGES ON training_batch_management.* TO 'user'@'localhost';`.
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

**Q1. How are batches and students related?**  
One batch has many students: `BatchStudent` has `@ManyToOne Batch` with FK `batch_id`.

**Q2. How do you prevent duplicate roll numbers in a batch but allow them across batches?**  
Composite unique key `(batch_id, roll_number)` instead of unique on `roll_number` alone.

**Q3. How is the student count produced?**  
`BatchService.toResponse` counts the loaded student list (`studentCount`).

**Q4. How does the roll-number search work?**  
`findByRollNumberContainingIgnoreCase…` across all batches; the view includes the batch name.

**Q5. Why return a `BatchResponse` DTO?**  
To include students and the count in one response and avoid lazy-loading/recursion issues.

**Q6. What does `@Transactional(readOnly = true)` do?**  
Optimises read-only operations and keeps the session open while building the response.

**Q7. Why upper-case roll numbers?**  
So `22cs101` and `22CS101` are treated as the same student.

**Q8. How does the batch card add a student?**  
It calls `onAddStudent(batchId, data)` from the page, which POSTs to `/api/batches/{id}/students` and reloads.
