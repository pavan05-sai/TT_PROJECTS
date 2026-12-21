-- Job Application Tracker : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE job_application_tracker;

INSERT INTO job_applications (company_name, job_role, application_date, status) VALUES
('Infosys', 'Systems Engineer', DATE_SUB(CURDATE(), INTERVAL 10 DAY), 'INTERVIEW'),
('TCS', 'Java Developer', DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'APPLIED'),
('Wipro', 'Software Engineer', DATE_SUB(CURDATE(), INTERVAL 20 DAY), 'REJECTED'),
('Zoho', 'Member Technical Staff', DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'SELECTED');
