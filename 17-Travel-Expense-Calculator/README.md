# Travel Expense Calculator

Estimate the cost of a trip and keep a record of previous trips and their expense summaries.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Enter destination, days and travellers plus travel, accommodation and food expenses; calculate total cost and cost per traveller; display saved trips with summaries.

## 2. Features implemented

- Trip form with client-side validation
- Calculate (preview, not saved) and Save buttons
- Total = travel + accommodation + food; per traveller = total ÷ travellers (rounded to 2 decimals); per-day cost
- Saved trips table with every expense and the totals
- Delete a saved trip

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
- A MySQL user (for example `root`) that has privileges on database `travel_expense_calculator`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
17-Travel-Expense-Calculator/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── travelexpense/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── TripController.java
│   │       │               ├── dto/
│   │       │               │   ├── TripRequest.java
│   │       │               │   └── TripResponse.java
│   │       │               ├── entity/
│   │       │               │   └── Trip.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── TripRepository.java
│   │       │               ├── service/
│   │       │               │   └── TripService.java
│   │       │               └── TravelExpenseApplication.java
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
│   │   │   └── tripApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── TripForm.jsx
│   │   ├── pages/
│   │   │   └── TripsPage.jsx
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
2. This project uses its **own database**: `travel_expense_calculator`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS travel_expense_calculator CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/travel_expense_calculator?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `travel_expense_calculator` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `TravelExpenseApplication` from IntelliJ IDEA / VS Code). When you see `Started TravelExpenseApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/trips` | List saved trips with total cost and cost per traveller (newest first) |
| POST | `/api/trips/calculate` | Calculate total and per-traveller cost without saving |
| POST | `/api/trips` | Save a trip and return its calculated totals |
| DELETE | `/api/trips/{id}` | Delete a saved trip |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Enter `Goa`, 4 days, 4 travellers, travel 6000, stay 8000, food 4000 → **Calculate**: total ₹18,000.00, per traveller ₹4,500.00.
2. Enter `0` travellers or `-100` for food → validation error.
3. Click **Save trip** → trip appears in *Saved trips*.
4. Refresh the page → saved trips remain.
5. Delete a trip.

## 12. Validation rules and business logic

- Destination required
- Days and travellers: whole numbers greater than 0 (max 365 / 1000)
- Travel, accommodation and food expenses: required, 0 or more, 2 decimals
- Calculations are done in the backend with `BigDecimal` (`HALF_UP` rounding); totals are not stored but recomputed from the saved expenses

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'travel_expense_calculator'` | Create it first: `CREATE DATABASE travel_expense_calculator;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `travel_expense_calculator`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `travel_expense_calculator`? If you use another user, `GRANT ALL PRIVILEGES ON travel_expense_calculator.* TO 'user'@'localhost';`.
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

**Q1. Where is the total cost calculated?**  
In `TripService.toResponse` using `BigDecimal.add`, so the rule lives in one place.

**Q2. Why is there a separate `/calculate` endpoint?**  
It returns the calculation without saving, supporting the *Calculate* button.

**Q3. How is division by zero avoided?**  
`@Min(1)` on travellers/days guarantees a non-zero divisor.

**Q4. Why store only the three expenses?**  
Totals are derived data; recomputing avoids inconsistency.

**Q5. What is `RoundingMode.HALF_UP`?**  
Standard school rounding to 2 decimals (0.005 → 0.01).

**Q6. How do you validate decimals?**  
`@DecimalMin("0.00")` and `@Digits(integer, fraction)`.

**Q7. How does the form share validation with two buttons?**  
`toRequest` validates and builds the payload; both Calculate and Save use it.

**Q8. What type is used for money in the entity?**  
`BigDecimal` mapped to `DECIMAL(12,2)`.
