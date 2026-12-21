-- Mini Project Management System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE mini_project_management;

INSERT INTO student_projects (name, description, start_date, deadline, status) VALUES
('Library App', 'Spring Boot + React library system', DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_ADD(CURDATE(), INTERVAL 20 DAY), 'IN_PROGRESS'),
('Portfolio Website', 'Personal portfolio', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 30 DAY), 'NOT_STARTED'),
('Calculator', 'Simple calculator', DATE_SUB(CURDATE(), INTERVAL 30 DAY), DATE_SUB(CURDATE(), INTERVAL 5 DAY), 'COMPLETED');
