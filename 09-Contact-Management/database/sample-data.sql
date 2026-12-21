-- Contact Management Application : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE contact_management;

INSERT INTO contacts (name, phone, email) VALUES
('Asha Reddy', '+91 98765 43210', 'asha@example.com'),
('Ashok Kumar', '9876501234', 'ashok@example.com'),
('Sneha Rao', '9123456780', 'sneha@example.com');
