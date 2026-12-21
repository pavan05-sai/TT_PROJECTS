# Inventory Management System

A stock register for a small shop that highlights products which need restocking.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add products (product ID, name, price, quantity), display all products with stock, update price/stock, search by name or product ID and show a warning when quantity is below five. Product IDs are unique; price and quantity cannot be negative.

## 2. Features implemented

- Add / edit / delete products
- Unique product ID (case-insensitive, stored upper-case)
- Search by name **or** product ID; *Low stock only* filter
- Low-stock rows highlighted with a ⚠ badge, *Out of stock* badge for 0, and a banner when anything is low
- Quick **−1 / +1** stock buttons (PATCH) and full edit for price and stock
- Summary: product count, low-stock count, total stock value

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
- A MySQL user (for example `root`) that has privileges on database `inventory_management`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
13-Inventory-Management/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── inventorymanagement/
│   │       │               ├── config/
│   │       │               │   └── CorsConfig.java
│   │       │               ├── controller/
│   │       │               │   └── ProductController.java
│   │       │               ├── dto/
│   │       │               │   ├── InventorySummary.java
│   │       │               │   ├── ProductRequest.java
│   │       │               │   ├── ProductResponse.java
│   │       │               │   └── StockRequest.java
│   │       │               ├── entity/
│   │       │               │   └── Product.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   └── ProductRepository.java
│   │       │               ├── service/
│   │       │               │   └── ProductService.java
│   │       │               └── InventoryManagementApplication.java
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
│   │   │   └── productApi.js
│   │   ├── components/
│   │   │   ├── Notice.jsx
│   │   │   └── ProductForm.jsx
│   │   ├── pages/
│   │   │   └── InventoryPage.jsx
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
2. This project uses its **own database**: `inventory_management`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS inventory_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/inventory_management?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `inventory_management` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `InventoryManagementApplication` from IntelliJ IDEA / VS Code). When you see `Started InventoryManagementApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/products` | List products; optional ?search= (name or product ID) and ?lowStock=true (quantity below 5) |
| GET | `/api/products/summary` | Totals: number of products, low-stock products and stock value |
| POST | `/api/products` | Add a product (unique product ID, price and quantity must not be negative) |
| PUT | `/api/products/{id}` | Update product details including price and stock |
| PATCH | `/api/products/{id}/stock` | Set only the stock quantity, body {"quantity": 12} |
| DELETE | `/api/products/{id}` | Delete a product |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Add `P001`, `Pen`, price `10`, quantity `3` → row highlighted with *Low stock* and the banner appears.
2. Add `p001` again → duplicate error.
3. Enter price `-1` or quantity `-5` → validation error.
4. Click **+1** three times → quantity 6, warning disappears.
5. Search `pen` and `P00` → results by name and by ID; tick *Low stock only*.
6. Edit a product's price and stock → table updates.

## 12. Validation rules and business logic

- Product ID, name: required; product ID unique (HTTP 409)
- Price: required, 0 or more, 2 decimals max
- Quantity: required whole number, 0 or more (cannot be reduced below 0)
- Low stock rule: `quantity < 5` (constant `LOW_STOCK_THRESHOLD` in `ProductService`)

## 13. Sample data

Optional sample rows are provided in `database/sample-data.sql`. Start the backend once first (so Hibernate creates the tables), then run: `mysql -u root -p < database/sample-data.sql`.

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'inventory_management'` | Create it first: `CREATE DATABASE inventory_management;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `inventory_management`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `inventory_management`? If you use another user, `GRANT ALL PRIVILEGES ON inventory_management.* TO 'user'@'localhost';`.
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

**Q1. Where is the low-stock rule implemented?**  
In `ProductService.toResponse` (`quantity < 5`) so every client gets the same `lowStock` flag; the UI only displays it.

**Q2. How do you search by name or ID with one query?**  
A JPQL query with `like` on both fields combined by `or`.

**Q3. Why is the product ID separate from the database `id`?**  
`id` is the technical primary key; `productId` is the business code that must be unique.

**Q4. How are negative values rejected?**  
`@DecimalMin("0.00")` and `@Min(0)` on the DTO; the DB column is also `NOT NULL`.

**Q5. What does PATCH `/stock` do?**  
Sets only the quantity so the UI can adjust stock quickly without sending the whole product.

**Q6. How is the stock value calculated?**  
`select sum(price * quantity)` in JPQL, so MySQL does the calculation.

**Q7. What happens when you reduce stock below zero?**  
The UI blocks it and the DTO validation rejects negative numbers (HTTP 400).

**Q8. Which HTTP status for a duplicate product ID?**  
409 Conflict.
