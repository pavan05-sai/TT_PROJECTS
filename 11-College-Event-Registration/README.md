# College Event Registration System

An organiser lists college events and students register to attend; registrations are counted per event.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add events (name, date, venue, description), list them, register participants (name, email) for a selected event, show the participants of an event and the total registrations per event. Validate required fields and email, and make it clear which event each participant registered for.

## 2. Features implemented

- Create / delete events
- Event table with date, venue, description and live registration count
- Select an event to register a participant (name + email) and to see its participant list
- Participant table repeats the event name so it is clear which event they joined
- Total number of events and registrations
- Rules: no duplicate email per event; registration closed for past events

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
- A MySQL user (for example `root`) that has privileges on database `college_event_registration`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
11-College-Event-Registration/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── eventregistration/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── EventController.java
│   │       │               ├── dto/
│   │       │               │   ├── EventRequest.java
│   │       │               │   ├── EventResponse.java
│   │       │               │   ├── ParticipantRequest.java
│   │       │               │   └── ParticipantResponse.java
│   │       │               ├── entity/
│   │       │               │   ├── Event.java
│   │       │               │   └── Participant.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── EventRepository.java
│   │       │               │   └── ParticipantRepository.java
│   │       │               ├── service/
│   │       │               │   └── EventService.java
│   │       │               └── EventRegistrationApplication.java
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
│   │   │   └── eventApi.js
│   │   ├── components/
│   │   │   ├── EventDetails.jsx
│   │   │   ├── EventForm.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── EventsPage.jsx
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
2. This project uses its **own database**: `college_event_registration`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS college_event_registration CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/college_event_registration?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `college_event_registration` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `EventRegistrationApplication` from IntelliJ IDEA / VS Code). When you see `Started EventRegistrationApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/events` | List events by date, each with its registration count and a closed flag for past events |
| GET | `/api/events/{id}` | Get one event |
| POST | `/api/events` | Create an event (name, date, venue, description) |
| DELETE | `/api/events/{id}` | Delete an event together with its registrations |
| GET | `/api/events/{eventId}/participants` | List the participants registered for an event |
| POST | `/api/events/{eventId}/participants` | Register a participant (name + email) for an event; duplicates and past events are rejected |
| DELETE | `/api/participants/{participantId}` | Cancel a participant's registration |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add an event `Hackathon`, a future date, venue `Auditorium`.
2. Click **Register / View**, register `Asha` / `asha@example.com` → listed and count becomes 1 in the event table.
3. Register the same email again → duplicate error.
4. Use an invalid email (`asha@`) → validation message.
5. Create an event with yesterday's date → it shows *Closed* and registration is blocked.
6. Remove a participant → count decreases.

## 12. Validation rules and business logic

- Event name, date, venue: required; description optional (max 500)
- Participant name required; email must match `name@domain.tld`
- Same email cannot register twice for the same event (HTTP 409)
- Past events (date before today) reject registration (HTTP 400) and show *Closed*
- Deleting an event removes its registrations

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'college_event_registration'` | Create it first: `CREATE DATABASE college_event_registration;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `college_event_registration`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `college_event_registration`? If you use another user, `GRANT ALL PRIVILEGES ON college_event_registration.* TO 'user'@'localhost';`.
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

**Q1. Which relationship links participants and events?**  
Many-to-one: many `Participant` rows reference one `Event` through `event_id`.

**Q2. How is the registration count calculated?**  
`countByEventId` in `EventService.toResponse` - always fresh from the database.

**Q3. Why nested URLs like `/events/{id}/participants`?**  
They express that participants belong to an event (REST resource hierarchy).

**Q4. How do you stop duplicate registrations?**  
`existsByEventIdAndEmailIgnoreCase` check → ConflictException (HTTP 409).

**Q5. Why does the response include `eventName`?**  
So the UI can show clearly which event each participant registered for.

**Q6. What happens to registrations when an event is deleted?**  
`deleteByEventId` removes them first to avoid foreign-key errors.

**Q7. How is the *closed* flag computed?**  
In the backend: `eventDate.isBefore(LocalDate.now())`.

**Q8. How does the child component refresh the parent counts?**  
It calls the `onChanged` callback (`load` of the parent) after each change.

**Q9. What is `useCallback` used for here?**  
To keep `load`/`notify` stable so `useEffect` does not re-run unnecessarily.
