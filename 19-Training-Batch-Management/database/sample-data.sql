-- Training Batch Management System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE training_batch_management;

INSERT INTO batches (batch_name, course_name, start_date) VALUES
('FSD-Batch-1', 'Full Stack Development using Java', CURDATE());

INSERT INTO batch_students (batch_id, name, roll_number)
SELECT id, 'Asha Reddy', '22CS101' FROM batches WHERE batch_name = 'FSD-Batch-1';
INSERT INTO batch_students (batch_id, name, roll_number)
SELECT id, 'Rahul Kumar', '22CS102' FROM batches WHERE batch_name = 'FSD-Batch-1';
