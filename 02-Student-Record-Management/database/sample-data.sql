-- Student Record Management System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE student_record_management;

INSERT INTO students (name, roll_number, branch, marks) VALUES
('Asha Reddy', '22CS101', 'CSE', 88),
('Rahul Kumar', '22CS102', 'CSE', 72),
('Sneha Rao', '22IT201', 'IT', 91),
('Kiran Patel', '22EC301', 'ECE', 55);
