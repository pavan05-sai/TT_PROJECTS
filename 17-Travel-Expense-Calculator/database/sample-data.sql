-- Travel Expense Calculator : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE travel_expense_calculator;

INSERT INTO trips (destination, days, travellers, travel_cost, accommodation_cost, food_cost, saved_at) VALUES
('Goa', 4, 4, 6000.00, 8000.00, 4000.00, NOW()),
('Ooty', 3, 2, 2500.00, 4500.00, 2000.00, NOW());
