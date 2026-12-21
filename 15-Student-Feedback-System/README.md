# Student Feedback System

Students submit feedback about a course or training session; trainers review all feedback and the overall rating.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Submit student name, course name, rating (1-5) and comments; display all feedback; calculate and show the average rating; filter by rating; show each entry with its course and comments. Ratings must be whole numbers 1-5 and the average must come from saved entries.

## 2. Features implemented

- Feedback form with star-rating dropdown
- Feedback cards with student, course badge, stars, comments and date
- Average rating calculated by MySQL `AVG` from the saved rows
- Filter by rating (1-5)
- Rating distribution (5★ … 1★) and total count
- Delete an entry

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
- A MySQL user (for example `root`) that has privileges on database `student_feedback_system`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
15-Student-Feedback-System/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── studentfeedback/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── FeedbackController.java
│   │       │               ├── dto/
│   │       │               │   ├── FeedbackRequest.java
│   │       │               │   └── FeedbackSummary.java
│   │       │               ├── entity/
│   │       │               │   └── Feedback.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── FeedbackRepository.java
│   │       │               ├── service/
│   │       │               │   └── FeedbackService.java
│   │       │               └── StudentFeedbackApplication.java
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
│   │   │   └── feedbackApi.js
│   │   ├── components/
│   │   │   ├── FeedbackForm.jsx
│   │   │   ├── Notice.jsx
│   │   │   └── Stars.jsx
│   │   ├── pages/
│   │   │   └── FeedbackPage.jsx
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
2. This project uses its **own database**: `student_feedback_system`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS student_feedback_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_feedback_system?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `student_feedback_system` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `StudentFeedbackApplication` from IntelliJ IDEA / VS Code). When you see `Started StudentFeedbackApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/feedback` | List feedback (newest first); optional filter ?rating=1..5 |
| GET | `/api/feedback/summary` | Average rating, total feedback and number of feedback entries per star rating |
| POST | `/api/feedback` | Submit feedback (student, course, whole-number rating 1-5, comments) |
| DELETE | `/api/feedback/{id}` | Delete a feedback entry |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Submit feedback: `Asha`, `Full Stack Java`, rating 5, comment → appears at the top; average = 5.00.
2. Submit a second one with rating 3 → average becomes 4.00.
3. Send a rating of `4.5` or `7` with Postman → HTTP 400 *Rating must be a whole number from 1 to 5*.
4. Choose *3 stars* in the filter → only 3-star feedback.
5. Check that every card shows the course and comments; delete one and watch the average update.

## 12. Validation rules and business logic

- Student name and course name required
- Rating: whole number 1-5 - `4.5`, `0` and `6` are rejected (`@DecimalMin/@DecimalMax/@Digits(fraction = 0)` on a `BigDecimal`, then `intValueExact()`)
- Comments optional, max 1000 characters
- Filter value outside 1-5 → HTTP 400
- With no feedback the average is shown as `-`

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'student_feedback_system'` | Create it first: `CREATE DATABASE student_feedback_system;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `student_feedback_system`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `student_feedback_system`? If you use another user, `GRANT ALL PRIVILEGES ON student_feedback_system.* TO 'user'@'localhost';`.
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

**Q1. Why accept the rating as `BigDecimal` in the DTO?**  
Jackson would silently turn `4.5` into `4` for an `Integer`; with `BigDecimal` + `@Digits(fraction = 0)` decimals are rejected.

**Q2. How is the average computed?**  
`select avg(f.rating) from Feedback f` in the repository; the service rounds to 2 decimals.

**Q3. What if there is no feedback?**  
`avg` returns null; the service returns 0 and the UI shows a dash.

**Q4. How does the rating filter work?**  
`GET /api/feedback?rating=4` → `findByRatingOrderBySubmittedAtDesc(4)`.

**Q5. How is the star display made?**  
`Stars.jsx` repeats ★ and ☆ characters according to the rating.

**Q6. What is `intValueExact()`?**  
Converts `BigDecimal` to `int` and throws if it has a fraction - a second safety check.

**Q7. Why store `submittedAt`?**  
To show the newest feedback first and when it was given.

**Q8. Which layers validate the rating?**  
React form (UX), Bean Validation on the DTO, and the service for the filter.
