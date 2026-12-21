# Online Quiz Application

A multiple-choice quiz where the server checks the answers and calculates the score.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Show at least five MCQs, let the student pick one answer per question, submit the quiz, calculate the score and show the final score and the correct answers - but only after submission.

## 2. Features implemented

- 8 multiple-choice questions loaded from MySQL (seeded on first start)
- One selectable answer per question, progress counter
- Submit Quiz button (blocked until all questions are answered)
- Backend calculates the score and returns the correct answers only in the submit response
- Result view highlights the correct option in green and a wrong choice in red
- Attempt history (last 10 attempts) stored in MySQL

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
- A MySQL user (for example `root`) that has privileges on database `online_quiz_application`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
07-Online-Quiz-Application/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── onlinequiz/
│   │       │               ├── config/
│   │       │               │   ├── CorsConfig.java
│   │       │               │   └── DataSeeder.java
│   │       │               ├── controller/
│   │       │               │   └── QuizController.java
│   │       │               ├── dto/
│   │       │               │   ├── AnswerRequest.java
│   │       │               │   ├── QuestionResult.java
│   │       │               │   ├── QuestionView.java
│   │       │               │   ├── QuizResult.java
│   │       │               │   └── SubmitRequest.java
│   │       │               ├── entity/
│   │       │               │   ├── Question.java
│   │       │               │   └── QuizAttempt.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── QuestionRepository.java
│   │       │               │   └── QuizAttemptRepository.java
│   │       │               ├── service/
│   │       │               │   └── QuizService.java
│   │       │               └── OnlineQuizApplication.java
│   │       └── resources/
│   │           └── application.properties
│   ├── .gitignore
│   └── pom.xml
├── database/
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.js
│   │   │   └── quizApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── QuestionCard.jsx
│   │   ├── pages/
│   │   │   └── QuizPage.jsx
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
2. This project uses its **own database**: `online_quiz_application`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS online_quiz_application CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/online_quiz_application?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `online_quiz_application` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `OnlineQuizApplication` from IntelliJ IDEA / VS Code). When you see `Started OnlineQuizApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/quiz/questions` | Get all quiz questions with their options (correct answers are NOT included) |
| POST | `/api/quiz/submit` | Submit answers [{questionId, selectedIndex}]; the backend returns score and the correct answers |
| GET | `/api/quiz/attempts` | Last 10 quiz attempts (name, score, time) |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Open the page: 8 questions appear with no correct answers shown (also check `http://localhost:8080/api/quiz/questions` - there is no answer field).
2. Click **Submit Quiz** without answering everything → error message.
3. Answer all questions and submit → score card, green/red highlights and a *Correct answer* label.
4. Check *Recent attempts* - the new attempt is listed (stored in `quiz_attempts`).
5. Click **Take the quiz again** → answers are cleared.

## 12. Validation rules and business logic

- `GET /api/quiz/questions` never contains `correctIndex` (`@JsonIgnore` and a dedicated `QuestionView` DTO)
- Selected option must be 0-3; student name max 100 characters (optional, defaults to `Anonymous`)
- Unanswered questions count as wrong on the server; the UI also requires all answers before submitting
- Score = number of answers equal to the stored correct option; percentage rounded to 2 decimals

## 13. Sample data

The 8 questions are inserted automatically by `config/DataSeeder.java` when the `questions` table is empty (no SQL needed). To add your own questions, insert rows into `questions` (`question_text, option_a..option_d, correct_index` where `correct_index` is 0-3).

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'online_quiz_application'` | Create it first: `CREATE DATABASE online_quiz_application;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `online_quiz_application`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `online_quiz_application`? If you use another user, `GRANT ALL PRIVILEGES ON online_quiz_application.* TO 'user'@'localhost';`.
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

**Q1. How do you hide the correct answers before submission?**  
The API returns `QuestionView` (no answer field) and the entity field is also `@JsonIgnore`d; answers are returned only by `/submit`.

**Q2. Why is scoring done in the backend?**  
The browser cannot be trusted; the server compares the submitted option index with the stored `correctIndex`.

**Q3. How are the options stored?**  
As four columns (`option_a`..`option_d`) and the correct answer as an index 0-3.

**Q4. What is `CommandLineRunner` used for here?**  
To seed the questions once at startup if the table is empty.

**Q5. What is the purpose of `QuizResult`?**  
It packages score, total, percentage and per-question results (with the correct index) for the UI.

**Q6. How does React keep the selected answers?**  
In an `answers` object state keyed by question id; each radio click updates it.

**Q7. Why do you save quiz attempts?**  
To show history and to demonstrate persisting results with JPA.

**Q8. What happens if the student skips a question?**  
The backend treats it as incorrect (`selectedIndex` is null) and the result card tells the student it was not answered.

**Q9. Why not store correct answers in the frontend?**  
Anyone could read them in the browser's developer tools.
