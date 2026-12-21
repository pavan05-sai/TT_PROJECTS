-- Student Feedback System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE student_feedback_system;

INSERT INTO feedback (student_name, course_name, rating, comments, submitted_at) VALUES
('Asha Reddy', 'Full Stack Java', 5, 'Very clear explanations and good labs.', NOW()),
('Rahul Kumar', 'Full Stack Java', 4, 'Good pace. More practice questions please.', NOW()),
('Sneha Rao', 'Python Basics', 3, 'Content was fine but sessions ran long.', NOW());
