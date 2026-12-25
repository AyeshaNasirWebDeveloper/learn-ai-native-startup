-- Test 4: one fictional table with five made-up rows. Run this yourself in the Neon SQL Editor
-- of your NEW test project only. Contains no real data.
CREATE TABLE bank_lines (
  id serial PRIMARY KEY,
  description text NOT NULL,
  amount numeric(12, 2) NOT NULL
);

INSERT INTO bank_lines (description, amount) VALUES
  ('Fictional card payment A', 45.00),
  ('Fictional transfer B', 850.00),
  ('Fictional direct debit C', 60.00),
  ('Fictional card payment D', 1200.00),
  ('Fictional transfer E', 500.00);
