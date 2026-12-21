# Course Registration System

A training-institute app where courses are listed and students register for them.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add courses (name, duration), display available courses, register a student (name, email, selected course), list registrations with the chosen course, and allow cancellation. Validate fields and email and show a confirmation message.

## 2. Features implemented

- Courses tab: add / delete courses, duration in weeks, number of registrations per course
- Registrations tab: course dropdown, name and email validation, confirmation message
- Registration list with the chosen course, newest first
- Cancel a registration (confirmation dialog)
- Duplicate protection: the same email cannot register twice for the same course (HTTP 409)
- A course with registrations cannot be deleted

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
- A MySQL user (for example `root`) that has privileges on database `course_registration_system`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
08-Course-Registration-System/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── courseregistration/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   ├── CourseController.java
│   │       │               │   └── RegistrationController.java
│   │       │               ├── dto/
│   │       │               │   ├── CourseRequest.java
│   │       │               │   ├── CourseResponse.java
│   │       │               │   ├── RegistrationRequest.java
│   │       │               │   └── RegistrationResponse.java
│   │       │               ├── entity/
│   │       │               │   ├── Course.java
│   │       │               │   └── Registration.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── CourseRepository.java
│   │       │               │   └── RegistrationRepository.java
│   │       │               ├── service/
│   │       │               │   ├── CourseService.java
│   │       │               │   └── RegistrationService.java
│   │       │               └── CourseRegistrationApplication.java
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
│   │   │   └── courseApi.js
│   │   ├── components/
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   ├── CoursesPage.jsx
│   │   │   └── RegistrationsPage.jsx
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
2. This project uses its **own database**: `course_registration_system`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS course_registration_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/course_registration_system?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `course_registration_system` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `CourseRegistrationApplication` from IntelliJ IDEA / VS Code). When you see `Started CourseRegistrationApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/courses` | List courses with their duration and number of registrations |
| POST | `/api/courses` | Add a course (name + duration in weeks) |
| DELETE | `/api/courses/{id}` | Delete a course (only when it has no registrations) |
| GET | `/api/registrations` | List all registrations (newest first) including the chosen course |
| POST | `/api/registrations` | Register a student (name, valid email, course); returns a confirmation message |
| DELETE | `/api/registrations/{id}` | Cancel a registration |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Courses tab: add `Full Stack Java`, `12` weeks.
2. Registrations tab: register `Asha`, `asha@example.com`, select the course → green confirmation with a registration number.
3. Enter `asha@` as email → validation message.
4. Register the same email for the same course again → duplicate error.
5. Registrations list shows the course name; click **Cancel** → entry removed. Return to Courses to see the updated count.

## 12. Validation rules and business logic

- Course name required and unique (case-insensitive); duration 1-260 weeks
- Student name required; email required and must look like `name@domain.tld`
- Course must exist (HTTP 404 otherwise)
- Email is stored in lower-case; duplicate email + course → HTTP 409
- Deleting a course that still has registrations → HTTP 409

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'course_registration_system'` | Create it first: `CREATE DATABASE course_registration_system;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `course_registration_system`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `course_registration_system`? If you use another user, `GRANT ALL PRIVILEGES ON course_registration_system.* TO 'user'@'localhost';`.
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

**Q1. How are courses and registrations related?**  
One course has many registrations: `Registration` has `@ManyToOne Course` with the foreign key `course_id`.

**Q2. How is the email validated?**  
Regex `@Pattern` on `RegistrationRequest` (backend) and the same regex in `RegistrationsPage.jsx`; `@Email` alone would accept `a@b`.

**Q3. How is the confirmation message produced?**  
`RegistrationService.register` returns a `RegistrationResponse` with a `message`, and React displays it in the success notice.

**Q4. What does cancelling do?**  
`DELETE /api/registrations/{id}` removes the registration row.

**Q5. How is the registration count per course computed?**  
`countByCourseId` (derived count query) in `CourseService.toResponse`.

**Q6. Why return `RegistrationResponse` instead of the entity?**  
To flatten the course fields and avoid exposing the whole `Course` object graph.

**Q7. How do the tabs share data?**  
`App.jsx` keeps a `version` counter; changing it makes the other tab reload its data.

**Q8. What does `@Transactional(readOnly = true)` do on `list`?**  
It keeps one read-only transaction open so lazy/related data can be mapped safely and efficiently.

**Q9. Which status is returned after a successful registration?**  
201 Created.
