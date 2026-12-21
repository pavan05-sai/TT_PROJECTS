-- Daily Habit Tracker : OPTIONAL sample data
-- Run AFTER the backend has started once (so Hibernate has created the tables).
USE daily_habit_tracker;

INSERT INTO habits (name) VALUES ('Read 20 pages'), ('Exercise'), ('Practise coding');

INSERT INTO habit_completions (habit_id, completion_date)
SELECT id, CURDATE() FROM habits WHERE name = 'Exercise';
