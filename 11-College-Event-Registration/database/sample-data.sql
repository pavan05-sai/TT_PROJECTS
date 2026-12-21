-- College Event Registration System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE college_event_registration;

INSERT INTO events (name, event_date, venue, description) VALUES
('Hackathon 2026', DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'Main Auditorium', '24-hour coding challenge'),
('Tech Talk: Cloud Careers', DATE_ADD(CURDATE(), INTERVAL 5 DAY), 'Seminar Hall 2', 'Guest lecture by industry experts');
