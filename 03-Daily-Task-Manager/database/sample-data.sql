-- Daily Task Manager : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE daily_task_manager;

INSERT INTO tasks (title, description, due_date, status) VALUES
('Finish lab record', 'Complete Full Stack lab record', DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'PENDING'),
('Revise Java collections', 'Lists, sets and maps', CURDATE(), 'PENDING'),
('Submit assignment', 'Already submitted', DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'COMPLETED');
