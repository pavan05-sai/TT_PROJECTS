# Daily Habit Tracker

Track simple habits and see which ones are completed or pending on any chosen day.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add habits by name, list them, mark a habit completed for a selected date, show completed and pending habits for that date, and allow edit/delete. A habit may be completed only once per date and each date shows its own status.

## 2. Features implemented

- Add / rename / delete habits (unique names)
- Date picker - the *Completed* and *Pending* lists change with the date
- Checkbox to complete or undo a habit for the selected date
- Per-day counters and a total-days-completed badge per habit
- Duplicate completion protection (HTTP 409 + DB unique key on habit and date)
- Future dates are not allowed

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
- A MySQL user (for example `root`) that has privileges on database `daily_habit_tracker`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
18-Daily-Habit-Tracker/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── habittracker/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── HabitController.java
│   │       │               ├── dto/
│   │       │               │   ├── CompletionRequest.java
│   │       │               │   ├── DayOverview.java
│   │       │               │   ├── HabitRequest.java
│   │       │               │   └── HabitStatus.java
│   │       │               ├── entity/
│   │       │               │   ├── Habit.java
│   │       │               │   └── HabitCompletion.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── HabitCompletionRepository.java
│   │       │               │   └── HabitRepository.java
│   │       │               ├── service/
│   │       │               │   └── HabitService.java
│   │       │               └── HabitTrackerApplication.java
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
│   │   │   └── habitApi.js
│   │   ├── components/
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── HabitsPage.jsx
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
2. This project uses its **own database**: `daily_habit_tracker`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS daily_habit_tracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/daily_habit_tracker?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `daily_habit_tracker` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `HabitTrackerApplication` from IntelliJ IDEA / VS Code). When you see `Started HabitTrackerApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/habits` | List all habits alphabetically |
| GET | `/api/habits/overview` | Completed and pending habits for a date: ?date=2026-10-25 |
| POST | `/api/habits` | Add a habit (name must be unique) |
| PUT | `/api/habits/{id}` | Rename a habit |
| DELETE | `/api/habits/{id}` | Delete a habit and its completion records |
| POST | `/api/habits/{id}/completions` | Mark a habit completed on a date, body {"date":"2026-10-25"}; a second completion for the same date returns 409 |
| DELETE | `/api/habits/{id}/completions` | Undo a completion: ?date=2026-10-25 |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add habits `Reading`, `Exercise`.
2. Tick `Reading` for today → it moves to *Completed*; counters change.
3. Change the date to yesterday → both habits pending again; change back → `Reading` completed.
4. Call `POST /api/habits/{id}/completions` twice with the same date (Postman) → second returns 409.
5. Rename a habit with **Edit**; delete another with **Delete**; refresh → state is kept.

## 12. Validation rules and business logic

- Habit name required, unique ignoring case (HTTP 409)
- Completion date required; future dates → HTTP 400
- A habit can be completed once per date: unique constraint `uk_habit_date (habit_id, completion_date)` + service check
- Undoing a completion that does not exist → HTTP 404
- Deleting a habit removes its completion records

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'daily_habit_tracker'` | Create it first: `CREATE DATABASE daily_habit_tracker;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `daily_habit_tracker`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `daily_habit_tracker`? If you use another user, `GRANT ALL PRIVILEGES ON daily_habit_tracker.* TO 'user'@'localhost';`.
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

**Q1. How do you ensure a habit is completed only once per day?**  
Unique constraint on `(habit_id, completion_date)` plus `existsByHabitIdAndCompletionDate` check returning HTTP 409.

**Q2. How are habits and completions modelled?**  
`Habit` 1 → * `HabitCompletion` (`@ManyToOne` with `habit_id`); each completion row stores one date.

**Q3. How does the UI show status for another date?**  
Changing the date triggers `GET /api/habits/overview?date=…`, which joins habits with that day's completion rows.

**Q4. Why is the completion `DELETE` using a query parameter?**  
The date identifies which completion to remove for the habit.

**Q5. What does `@JsonIgnore` on `habit` do?**  
Avoids serialising the parent inside the child (prevents recursion / extra data).

**Q6. What happens to completions when a habit is deleted?**  
`deleteByHabitId` removes them first to satisfy the foreign key.

**Q7. How are pending habits determined?**  
Habits whose id is not in the set of completed habit ids for the date.

**Q8. Why block future dates?**  
A habit cannot truly be completed in the future; the service enforces it.
