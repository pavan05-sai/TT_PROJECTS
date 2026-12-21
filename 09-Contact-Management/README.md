# Contact Management Application

A digital contact book to save, search, edit and delete contacts.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add a contact with name, phone number and email; show all contacts; search by name; edit or delete a contact; show a helpful message when a search finds nothing. Validate required fields and email format, and keep contacts after refresh.

## 2. Features implemented

- Add / edit / delete contacts
- Alphabetical list with clickable `tel:` and `mailto:` links
- Search by name while typing (partial, case-insensitive, handled by the backend)
- Helpful *no contact found* message that names the search text
- Client-side and server-side validation of name, phone and email
- Contact count in the list heading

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
- A MySQL user (for example `root`) that has privileges on database `contact_management`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
09-Contact-Management/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── contactmanagement/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── ContactController.java
│   │       │               ├── dto/
│   │       │               │   └── ContactRequest.java
│   │       │               ├── entity/
│   │       │               │   └── Contact.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── ContactRepository.java
│   │       │               ├── service/
│   │       │               │   └── ContactService.java
│   │       │               └── ContactManagementApplication.java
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
│   │   │   └── contactApi.js
│   │   ├── components/
│   │   │   ├── ContactForm.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── ContactsPage.jsx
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
2. This project uses its **own database**: `contact_management`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS contact_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/contact_management?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `contact_management` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `ContactManagementApplication` from IntelliJ IDEA / VS Code). When you see `Started ContactManagementApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/contacts` | List contacts alphabetically; optional search by name: ?name=ash (partial, case-insensitive) |
| GET | `/api/contacts/{id}` | Get one contact |
| POST | `/api/contacts` | Add a contact (name, phone, email) |
| PUT | `/api/contacts/{id}` | Edit a contact |
| DELETE | `/api/contacts/{id}` | Delete a contact |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add `Asha Reddy`, `9876543210`, `asha@example.com` → appears in the list.
2. Try an email like `asha@` or an empty name → validation message.
3. Type `ash` in the search box → contacts whose name contains *ash* are shown.
4. Type `zzz` → message: *No contact found with the name “zzz”*.
5. Click **Edit**, change the phone and update; then **Delete** a contact; refresh the page → data persists.

## 12. Validation rules and business logic

- Name: required (max 100 characters)
- Phone: required, 7-15 digits, optional leading `+`, spaces or `-` allowed
- Email: required and must look like `name@domain.tld` (stored in lower-case)
- Invalid input → HTTP 400 with field-wise messages

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'contact_management'` | Create it first: `CREATE DATABASE contact_management;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `contact_management`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `contact_management`? If you use another user, `GRANT ALL PRIVILEGES ON contact_management.* TO 'user'@'localhost';`.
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

**Q1. How does the name search work?**  
`findByNameContainingIgnoreCaseOrderByNameAsc` runs SQL `LIKE %text%` case-insensitively.

**Q2. Why debounce the search input?**  
A 300 ms `setTimeout` avoids calling the API on every keystroke.

**Q3. How do you validate the email?**  
A regex `@Pattern` in `ContactRequest` and the same regex in `ContactForm.jsx`.

**Q4. What is the benefit of derived query methods?**  
Spring Data builds the SQL from the method name - no manual query needed.

**Q5. Why return an empty list instead of 404 for no results?**  
No match is a valid result of a search; the UI shows the helpful message.

**Q6. How is edit mode handled?**  
`editing` state holds the selected contact; the form is pre-filled and submits PUT.

**Q7. What is `@PathVariable`?**  
Binds the `{id}` part of the URL to the method parameter.

**Q8. How do you make the data survive a refresh?**  
It is saved in MySQL through the repository, not kept in React state.
