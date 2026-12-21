# TT Full Stack Development using Java - 20 Practice Projects

Complete React + Spring Boot + MySQL solutions for the 20 practice questions of **EMA3151 Full Stack Development using JAVA** (III B.Tech I Sem Lab External / TT Project Evaluation). Every project is independent: its own backend, frontend, database, README and viva questions.

## Projects

| # | Folder | Project | MySQL database |
|---|---|---|---|
| 1 | `01-Personal-Expense-Tracker` | Personal Expense Tracker | `personal_expense_tracker` |
| 2 | `02-Student-Record-Management` | Student Record Management System | `student_record_management` |
| 3 | `03-Daily-Task-Manager` | Daily Task Manager | `daily_task_manager` |
| 4 | `04-Library-Book-Management` | Library Book Management System | `library_book_management` |
| 5 | `05-Product-Listing-Shopping-Cart` | Product Listing and Shopping Cart | `product_shopping_cart` |
| 6 | `06-Student-Attendance-Tracker` | Student Attendance Tracker | `student_attendance_tracker` |
| 7 | `07-Online-Quiz-Application` | Online Quiz Application | `online_quiz_application` |
| 8 | `08-Course-Registration-System` | Course Registration System | `course_registration_system` |
| 9 | `09-Contact-Management` | Contact Management Application | `contact_management` |
| 10 | `10-Job-Application-Tracker` | Job Application Tracker | `job_application_tracker` |
| 11 | `11-College-Event-Registration` | College Event Registration System | `college_event_registration` |
| 12 | `12-Appointment-Booking-System` | Appointment Booking System | `appointment_booking_system` |
| 13 | `13-Inventory-Management` | Inventory Management System | `inventory_management` |
| 14 | `14-Simple-Billing-Application` | Simple Billing Application | `simple_billing_application` |
| 15 | `15-Student-Feedback-System` | Student Feedback System | `student_feedback_system` |
| 16 | `16-Complaint-Management` | Complaint Management System | `complaint_management` |
| 17 | `17-Travel-Expense-Calculator` | Travel Expense Calculator | `travel_expense_calculator` |
| 18 | `18-Daily-Habit-Tracker` | Daily Habit Tracker | `daily_habit_tracker` |
| 19 | `19-Training-Batch-Management` | Training Batch Management System | `training_batch_management` |
| 20 | `20-Mini-Project-Management` | Mini Project Management System | `mini_project_management` |

## Common technology stack

- Frontend: React 18, Vite 5, Axios, plain responsive CSS (JavaScript + JSX, React Hooks)
- Backend: Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA (Hibernate), Jakarta Bean Validation, Maven
- Database: MySQL 8.x (+ MySQL Connector/J) - **a separate database for every project**

## Prerequisites

1. JDK 17+ (`java -version`) and Maven 3.8+ (`mvn -version`) - IntelliJ IDEA's bundled Maven also works
2. Node.js 18+ and npm
3. MySQL Server 8.x running on `localhost:3306` with a user that can create/use databases (e.g. `root`)
4. VS Code or IntelliJ IDEA

## Extract and run one project

1. Extract `TT_Full_Stack_Java_20_Projects.zip`; open ONE project folder (for example `01-Personal-Expense-Tracker`) in VS Code / IntelliJ.
2. Create its database (each project README gives the exact name):
   `mysql -u root -p < database/schema.sql`
3. Edit `backend/src/main/resources/application.properties` - only these 3 lines:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/<database_name>?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```
4. Start the backend: `cd backend && mvn spring-boot:run` (http://localhost:8080). Hibernate creates the tables automatically (`ddl-auto=update`).
5. Start the frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173). The API URL is `VITE_API_BASE_URL` in `frontend/.env`.

Run **one project at a time** (all backends use port 8080 and all frontends 5173) or change `server.port` / `.env` if you want several at once.

## Important notes

- The database itself must exist before the backend starts; Hibernate only creates/updates tables.
- `database/sample-data.sql` (where present) is optional - run it after the first backend start. Projects 05, 07 and 14 also insert demo data automatically on first start when their tables are empty.
- No credentials are stored in Java code; there are no environment variables to configure.
- Each project README has API endpoints, manual test steps, validation rules, troubleshooting and 8-9 viva questions with answers.

## What was verified (and what was not)

The generation environment had **no Maven, no internet access, no npm registry and no MySQL server**, so the following was done:

| Check | Result |
|---|---|
| All 20 backends compiled with `javac` (Java 21 compiler, `-source 17`) against hand-written API stubs of Spring/Jakarta/Jackson annotations | passed - validates syntax, imports, types, record/DTO usage, repository/service/controller method names |
| All 163 frontend `.js/.jsx` files parsed with the TypeScript compiler (JSX syntax check) | 0 syntax errors |
| Every `api.get/post/put/patch/delete` call in the frontends matched against a real controller mapping (method + path) | passed (107 calls, 113 endpoints) |
| Every field of every backend request DTO is used by the frontend | passed |
| Every endpoint appears in its project README (README endpoint tables are generated from the controllers) | passed |
| `database/sample-data.sql` table/column names checked against entity mappings | passed |
| DB name consistent across `application.properties`, `schema.sql`, README; unique DB/package/app names; no unresolved placeholders; pom has MySQL/JPA/validation/web | passed |

**Not verified here (please test locally):** `mvn` build with real dependencies, Spring startup, Hibernate table generation and the live MySQL connection, `npm install` / `npm run build`, and in-browser behaviour. If something fails when you run it, read the first `Caused by:` line and the project README troubleshooting section.
