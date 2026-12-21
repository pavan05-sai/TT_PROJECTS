-- Course Registration System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE course_registration_system;

INSERT INTO courses (name, duration_weeks) VALUES
('Full Stack Development using Java', 12),
('Python for Data Science', 8),
('Cloud Fundamentals', 6);
