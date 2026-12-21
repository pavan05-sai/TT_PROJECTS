-- Simple Billing Application : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE simple_billing_application;

INSERT INTO products (name, price) VALUES
('Pulses 1kg', 120.00),
('Salt 1kg', 22.00);
