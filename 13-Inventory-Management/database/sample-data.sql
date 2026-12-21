-- Inventory Management System : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE inventory_management;

INSERT INTO products (product_id, name, price, quantity) VALUES
('P001', 'Ball Pen (Blue)', 10.00, 120),
('P002', 'Notebook A4', 55.00, 3),
('P003', 'Geometry Box', 85.50, 4),
('P004', 'Calculator', 450.00, 15);
