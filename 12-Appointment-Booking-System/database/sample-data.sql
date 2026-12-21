-- Appointment Booking System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE appointment_booking_system;

INSERT INTO appointments (student_name, appointment_date, appointment_time, purpose, status, slot_key) VALUES
('Asha Reddy', DATE_ADD(CURDATE(), INTERVAL 1 DAY), '10:00:00', 'Project guidance', 'BOOKED', CONCAT(DATE_ADD(CURDATE(), INTERVAL 1 DAY), ' 10:00')),
('Rahul Kumar', DATE_ADD(CURDATE(), INTERVAL 1 DAY), '11:30:00', 'Placement doubts', 'BOOKED', CONCAT(DATE_ADD(CURDATE(), INTERVAL 1 DAY), ' 11:30'));
