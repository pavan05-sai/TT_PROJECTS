-- Student Attendance Tracker : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE student_attendance_tracker;

INSERT INTO students (name, roll_number) VALUES
('Asha Reddy', '22CS101'),
('Rahul Kumar', '22CS102'),
('Sneha Rao', '22CS103');

INSERT INTO attendance_records (student_id, attendance_date, status)
SELECT id, CURDATE(), 'PRESENT' FROM students WHERE roll_number IN ('22CS101', '22CS103');
INSERT INTO attendance_records (student_id, attendance_date, status)
SELECT id, CURDATE(), 'ABSENT' FROM students WHERE roll_number = '22CS102';
