# Appointment Booking System

A basic booking system for a trainer, mentor or college office: students request a time slot, staff review and manage the bookings.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Create appointments (student name, date, time), list them, edit them, cancel or delete them and show each appointment's status. Two appointments must never use the same date and time slot.

## 2. Features implemented

- Book an appointment (name, date, time, optional purpose)
- Status badges: Booked / Completed / Cancelled
- Edit a booked appointment
- Cancel, complete, re-book and delete actions
- Status filter
- Slot protection by date + time (HTTP 409) enforced by a database unique key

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
- A MySQL user (for example `root`) that has privileges on database `appointment_booking_system`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
12-Appointment-Booking-System/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── appointmentbooking/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── AppointmentController.java
│   │       │               ├── dto/
│   │       │               │   ├── AppointmentRequest.java
│   │       │               │   └── AppointmentStatusRequest.java
│   │       │               ├── entity/
│   │       │               │   ├── Appointment.java
│   │       │               │   └── AppointmentStatus.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── AppointmentRepository.java
│   │       │               ├── service/
│   │       │               │   └── AppointmentService.java
│   │       │               └── AppointmentBookingApplication.java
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
│   │   │   ├── appointmentApi.js
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── AppointmentForm.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── AppointmentsPage.jsx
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
2. This project uses its **own database**: `appointment_booking_system`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS appointment_booking_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/appointment_booking_system?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `appointment_booking_system` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `AppointmentBookingApplication` from IntelliJ IDEA / VS Code). When you see `Started AppointmentBookingApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/appointments` | List appointments by date/time; optional filter ?status=BOOKED|COMPLETED|CANCELLED |
| POST | `/api/appointments` | Book an appointment (student name, date, time); a taken slot returns 409 |
| PUT | `/api/appointments/{id}` | Edit a booked appointment (name, date, time, purpose) |
| PATCH | `/api/appointments/{id}/status` | Change status: BOOKED, COMPLETED or CANCELLED, body {"status":"CANCELLED"} |
| DELETE | `/api/appointments/{id}` | Delete an appointment permanently |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Book `Asha` tomorrow at `10:00` → status *Booked*.
2. Book another student for the same date and time → error: slot already booked.
3. Edit the first appointment and move it to `11:00` → saved; the `10:00` slot is free again.
4. Click **Cancel** → *Cancelled* (struck through). Book a new student at that time → allowed.
5. Select a past date/time → validation message. Use **Delete** to remove an appointment permanently.

## 12. Validation rules and business logic

- Student name, date and time are required
- Date/time cannot be in the past
- Slot rule: an active (Booked/Completed) appointment owns its date+time; a second one for the same slot is rejected with HTTP 409
- Cancelling frees the slot; re-booking a cancelled appointment succeeds only if the slot is still free
- Only Booked appointments can be edited; changing to the same status → HTTP 409

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'appointment_booking_system'` | Create it first: `CREATE DATABASE appointment_booking_system;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `appointment_booking_system`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `appointment_booking_system`? If you use another user, `GRANT ALL PRIVILEGES ON appointment_booking_system.* TO 'user'@'localhost';`.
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

**Q1. How do you prevent two appointments in the same slot?**  
A nullable unique column `slot_key` (`yyyy-MM-dd HH:mm`) is set only for active appointments; the unique index blocks duplicates even with simultaneous requests, and the service returns a friendly 409.

**Q2. Why is `slot_key` set to null when cancelling?**  
MySQL allows many NULLs in a unique index, so cancelled appointments no longer occupy the slot.

**Q3. What is the difference between cancel and delete?**  
Cancel keeps the record with status CANCELLED (history); delete removes the row.

**Q4. Which Java types hold date and time?**  
`LocalDate` and `LocalTime` (java.time), mapped to MySQL `DATE` and `TIME`.

**Q5. How is an edit prevented from clashing with itself?**  
`ensureSlotFree(key, ownId)` ignores the appointment being edited.

**Q6. Why is `@JsonIgnore` on `slotKey`?**  
It is an internal technical field and should not appear in API responses.

**Q7. Why use PATCH for status changes?**  
Only the status (and slot ownership) changes - a partial update.

**Q8. How do you stop booking a time that has passed?**  
`validateNotInPast` compares `LocalDateTime.of(date, time)` with `LocalDateTime.now()`.

**Q9. Where are the status colours decided?**  
In `AppointmentsPage.jsx` (`STATUS` map) based on the status string returned by the API.
