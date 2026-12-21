-- Complaint Management System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE complaint_management;

INSERT INTO complaints (complaint_code, title, description, category, status, created_at) VALUES
('CMP-90001', 'Wi-Fi not working in lab 3', 'The Wi-Fi has been down since Monday.', 'IT_SUPPORT', 'OPEN', NOW()),
('CMP-90002', 'Water leakage in hostel block B', 'Leakage near the second-floor washroom.', 'HOSTEL', 'IN_PROGRESS', NOW());
