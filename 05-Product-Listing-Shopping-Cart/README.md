# Product Listing and Shopping Cart

A mini shop: products are loaded from MySQL, the user builds a cart and the backend calculates every total.

> Stack: **React 18 (Vite) + Axios** · **Java 17 + Spring Boot 3.3.5 (Spring Web, Spring Data JPA/Hibernate, Bean Validation)** · **MySQL 8.x** · Maven

## 1. Problem statement (summary)

Add products (name and price) and display them; add products to a cart; increase/decrease quantity or remove an item; show each item's total (price x quantity) and the overall cart total, updating on every change. Saving an order is optional.

## 2. Features implemented

- Product catalogue loaded from the backend (add / delete products)
- Add to cart, increase (+), decrease (−), remove, clear cart
- Item total and cart total calculated by the backend on every change (`POST /api/cart/calculate`)
- Optional: *Place order* saves the order and its lines with a price snapshot
- Demo products are inserted automatically on the first start (`DataSeeder`)
- Loading, empty and error states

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
- A MySQL user (for example `root`) that has privileges on database `product_shopping_cart`
- VS Code or IntelliJ IDEA

## 5. Folder structure

```
05-Product-Listing-Shopping-Cart/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── tt/
│   │       │           └── shoppingcart/
│   │       │               ├── config/
│   │       │               │   ├── CorsConfig.java
│   │       │               │   └── DataSeeder.java
│   │       │               ├── controller/
│   │       │               │   ├── CartController.java
│   │       │               │   └── ProductController.java
│   │       │               ├── dto/
│   │       │               │   ├── CartItemRequest.java
│   │       │               │   ├── CartLine.java
│   │       │               │   ├── CartRequest.java
│   │       │               │   ├── CartResponse.java
│   │       │               │   ├── OrderResponse.java
│   │       │               │   └── ProductRequest.java
│   │       │               ├── entity/
│   │       │               │   ├── OrderLine.java
│   │       │               │   ├── Product.java
│   │       │               │   └── ShopOrder.java
│   │       │               ├── exception/
│   │       │               │   ├── BadRequestException.java
│   │       │               │   ├── ConflictException.java
│   │       │               │   ├── GlobalExceptionHandler.java
│   │       │               │   └── NotFoundException.java
│   │       │               ├── repository/
│   │       │               │   ├── ProductRepository.java
│   │       │               │   └── ShopOrderRepository.java
│   │       │               ├── service/
│   │       │               │   ├── CartService.java
│   │       │               │   └── ProductService.java
│   │       │               └── ShoppingCartApplication.java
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
│   │   │   └── shopApi.js
│   │   ├── components/
│   │   │   ├── Cart.jsx
│   │   │   ├── Notice.jsx
│   │   │   └── ProductForm.jsx
│   │   ├── pages/
│   │   │   └── ShopPage.jsx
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
2. This project uses its **own database**: `product_shopping_cart`.
3. Create it **before starting the backend** (Hibernate creates tables, but not the database):

```sql
CREATE DATABASE IF NOT EXISTS product_shopping_cart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Or run the ready-made script: `mysql -u root -p < database/schema.sql` (or open `database/schema.sql` in MySQL Workbench and execute it).

4. Tables are then created/updated automatically on the first backend start because `spring.jpa.hibernate.ddl-auto=update`. No SQL table scripts are executed by Spring (there is no `schema.sql` inside the backend), so the two strategies never conflict.

## 7. Configure `application.properties`

Open `backend/src/main/resources/application.properties` and change only these lines:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/product_shopping_cart?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

- **Database name** → the word after `3306/` (keep `product_shopping_cart` unless you created a different name).
- **Host / port** → `localhost:3306` (change if MySQL runs elsewhere or on another port).
- **Username / password** → your own MySQL credentials. Replace `YOUR_MYSQL_PASSWORD` with your real password (leave it empty if your root user has no password).
- No credentials are stored in Java code, and no environment variables are needed.

## 8. Run the backend (port 8080)

```bash
cd backend
mvn spring-boot:run
```

(or run `ShoppingCartApplication` from IntelliJ IDEA / VS Code). When you see `Started ShoppingCartApplication`, the API is live at **http://localhost:8080**.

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
| GET | `/api/products` | List all available products |
| POST | `/api/products` | Add a product (name and positive price) |
| DELETE | `/api/products/{id}` | Delete a product |
| POST | `/api/cart/calculate` | Calculate item totals and the cart total for [{productId, quantity}] (prices read from the database) |
| POST | `/api/cart/checkout` | Optional: place an order - saves the cart lines and total |

Errors are returned as JSON: `{ "timestamp", "status", "message", "errors": { "field": "message" } }` with HTTP 400 (validation), 404 (not found) or 409 (conflict/duplicate).

## 11. How to test the main features manually

1. Open the page: the 6 demo products are listed (loaded from MySQL).
2. Click **Add to cart** twice on a product → quantity 2, item total = price x 2.
3. Use **−** until the quantity reaches 0 → the item disappears; use **+** and **Remove** on others.
4. Watch the *Cart total* update after every click.
5. Add a product with price `0` → validation error. Add a valid product → it appears in the list.
6. Click **Place order** → success message with an order number; the cart empties (row stored in `shop_orders`).

## 12. Validation rules and business logic

- Product name required; price must be greater than 0 (max 2 decimals)
- Cart item: product id required, quantity 1-100 (decreasing to 0 removes the item)
- Duplicate product lines in one request are merged
- Prices are always read from the database, so the client cannot send fake prices
- Unknown product id → HTTP 404; empty cart cannot be checked out (HTTP 400)

## 13. Sample data

On first start with an empty `products` table, `config/DataSeeder.java` inserts 6 demo products automatically - no SQL needed. `database/sample-data.sql` adds two extra products (optional).

## 14. Common errors and solutions

| Problem | Solution |
|---|---|
| `Access denied for user 'root'@'localhost'` | Wrong username/password in `application.properties`. Test with `mysql -u root -p`. |
| `Unknown database 'product_shopping_cart'` | Create it first: `CREATE DATABASE product_shopping_cart;` (see section 6). |
| `Communications link failure` / `Connection refused` | MySQL is not running or uses a different port. Start MySQL and check the port in the JDBC URL. |
| `Port 8080 was already in use` | Stop the other program or set `server.port=8081` in `application.properties` **and** `VITE_API_BASE_URL=http://localhost:8081/api` in `frontend/.env`. |
| Port 5173 busy | Vite automatically picks 5174; then add that origin to `CorsConfig.java`, or free port 5173. |
| `Public Key Retrieval is not allowed` | Keep `allowPublicKeyRetrieval=true` in the JDBC URL (already included). |
| Browser shows "Cannot reach the backend" | Backend is not running, or `VITE_API_BASE_URL` is wrong. Open `http://localhost:8080/api/...` in the browser to check. |
| CORS error in browser console | Frontend is running on an origin other than 5173/4173; add it in `CorsConfig.java`. |
| `npm install` fails | Check the Node version (18+) and your internet connection. |


## 15. MySQL connection troubleshooting checklist

1. `mysql -u root -p` works from a terminal? If not, fix the password/service first.
2. `SHOW DATABASES;` lists `product_shopping_cart`? If not, create it.
3. `SHOW GRANTS FOR 'root'@'localhost';` shows privileges on `product_shopping_cart`? If you use another user, `GRANT ALL PRIVILEGES ON product_shopping_cart.* TO 'user'@'localhost';`.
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

**Q1. Why calculate the cart in the backend?**  
The server is the trusted source of prices; the client only sends product ids and quantities, so totals cannot be tampered with.

**Q2. How is the cart stored?**  
In React state (`useState`) while shopping; it is only persisted if the user places an order (optional feature).

**Q3. Why use `BigDecimal.multiply` and `setScale`?**  
Exact decimal arithmetic for money with 2 decimal places and `HALF_UP` rounding.

**Q4. What is a `CommandLineRunner`?**  
A Spring bean whose `run` method executes once after startup - used here to seed demo products.

**Q5. How are `OrderLine` rows linked to `ShopOrder`?**  
`@OneToMany(cascade = ALL)` with a `@JoinColumn(name = "order_id")`; saving the order saves its lines.

**Q6. Why does an order copy the product name and price?**  
So historical orders do not change when a product price is edited or the product is deleted.

**Q7. How does the cart total refresh automatically?**  
A `useEffect` depends on `cart`; each change calls `/cart/calculate` and stores the response.

**Q8. Which HTTP status is returned on checkout?**  
201 Created with the order id.

**Q9. What does `@Valid List<@Valid CartItemRequest>` do?**  
It validates the list and every item inside it.
