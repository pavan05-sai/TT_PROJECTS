# Simple Billing Application

A shop billing screen: choose products, enter quantities, see the discount and print a readable bill.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Enter a customer name, select products and quantities, calculate item totals and the subtotal, apply a 10% discount when the subtotal is greater than ₹1,000, display the final amount and allow printing the bill. Product details come from the backend; saving bills is optional.

## 2. Features implemented

- Product list loaded from MySQL (8 demo products seeded on first start; add more in the UI)
- Add items with quantity; the same product added twice is merged
- Live preview from the backend: Item Total = Price × Quantity, subtotal, discount, final amount
- 10% discount **only when subtotal > ₹1,000** (exactly ₹1,000 gets no discount)
- Optional: *Generate bill* saves it (bill number) and shows a printable bill (**Print bill** uses the browser print dialog; print CSS hides the rest of the page)
- Recent bills list with *View / Print*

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
- A MySQL user (for example `root`) that has privileges on database `simple_billing_application`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
14-Simple-Billing-Application/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── billingapp/
│   │       │               ├── config/
│   │       │               │   ├── CorsConfig.java
│   │       │               │   └── DataSeeder.java
│   │       │               ├── controller/
│   │       │               │   ├── BillController.java
│   │       │               │   └── ProductController.java
│   │       │               ├── dto/
│   │       │               │   ├── BillItemRequest.java
│   │       │               │   ├── BillRequest.java
│   │       │               │   ├── BillResponse.java
│   │       │               │   ├── LineItem.java
│   │       │               │   └── ProductRequest.java
│   │       │               ├── entity/
│   │       │               │   ├── Bill.java
│   │       │               │   ├── BillLine.java
│   │       │               │   └── Product.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── BillRepository.java
│   │       │               │   └── ProductRepository.java
│   │       │               ├── service/
│   │       │               │   ├── BillingService.java
│   │       │               │   └── ProductService.java
│   │       │               └── BillingApplication.java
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
│   │   │   ├── billingApi.js
│   │   │   └── client.js
│   │   ├── components/
│   │   │   ├── BillView.jsx
│   │   │   └── Notice.jsx
│   │   ├── pages/
│   │   │   └── BillingPage.jsx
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
2. This project uses its **own database**: `simple_billing_application`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS simple_billing_application CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/simple_billing_application?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `simple_billing_application` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `BillingApplication` from IntelliJ IDEA / VS Code). When you see `Started BillingApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/products` | List products available for billing |
| POST | `/api/products` | Add a product (name, positive price) |
| POST | `/api/bills/calculate` | Preview a bill: item totals, subtotal, 10% discount above Rs. 1000 and final amount (not saved) |
| POST | `/api/bills` | Generate and save the bill (returns the bill number for printing) |
| GET | `/api/bills` | List the 20 most recent saved bills |
| GET | `/api/bills/{id}` | Get one saved bill |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Enter customer `Ravi`, add `Rice 1kg` x 2 → subtotal ₹124.00, discount 0%.
2. Add `Cooking Oil 1L` x 10 → subtotal above ₹1,000 → discount (10%) and final amount are shown.
3. Create a case with subtotal exactly ₹1,000 (e.g. a product priced 500 x 2) → **no** discount.
4. Click **Generate bill** → printable bill appears with a bill number; click **Print bill** (print preview shows only the bill).
5. Try generating without a customer name → error.
6. Open **View / Print** from *Recent bills* to reprint an earlier bill.

## 12. Validation rules and business logic

- Customer name required
- At least one item; quantity 1-1000; product must exist (HTTP 404 otherwise)
- Prices always come from the database
- Discount rule is in `BillingService`: `subtotal > 1000` → `subtotal × 10 / 100`, rounded to 2 decimals
- Product price must be greater than 0

## 13. Sample data

On first start with an empty `products` table, `config/DataSeeder.java` inserts 8 demo grocery products automatically. `database/sample-data.sql` adds two more (optional).

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'simple_billing_application'` | Create it first: `CREATE DATABASE simple_billing_application;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `simple_billing_application`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `simple_billing_application`? If you use another user, `GRANT ALL PRIVILEGES ON simple_billing_application.* TO 'user'@'localhost';`.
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

**Q1. Where is the discount calculated and why?**  
In `BillingService.calculate` on the server so the rule is applied consistently and cannot be altered in the browser.

**Q2. Why `subtotal.compareTo(1000) > 0`?**  
`BigDecimal` must be compared with `compareTo`, and the rule says *greater than* ₹1,000 (strictly).

**Q3. How does printing work?**  
`window.print()` plus a `@media print` stylesheet that hides everything except the bill (`.no-print` elements).

**Q4. Why store `BillLine.unitPrice` instead of linking to `Product`?**  
A saved bill must not change if a product price changes later.

**Q5. What is the difference between calculate and generate endpoints?**  
`/calculate` only previews; `POST /api/bills` saves the bill and returns the bill number.

**Q6. How are duplicate product lines handled?**  
Merged by product id (`Map.merge`) so quantities add up.

**Q7. What does `RoundingMode.HALF_UP` do?**  
Rounds 0.5 and above up when limiting money values to 2 decimals.

**Q8. How does the preview refresh?**  
A `useEffect` depends on `items` and calls `/bills/calculate` after each change.

**Q9. Why `FetchType.EAGER` for bill lines?**  
`open-in-view` is disabled, so lines are loaded together with the bill to avoid lazy-loading errors.
