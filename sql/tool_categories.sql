-- Tool Categories table - Fix UNIQUE constraint
-- Run this in your Supabase SQL Editor

-- Drop and recreate the table without UNIQUE constraint
DROP TABLE IF EXISTS tool_categories;

CREATE TABLE tool_categories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Safety
ALTER TABLE tool_categories ENABLE ROW LEVEL SECURITY;

-- Allow public access
CREATE POLICY "Public read access" ON tool_categories
  FOR SELECT USING (true);

CREATE POLICY "Public full access" ON tool_categories
  FOR ALL USING (true)
  WITH CHECK (true);

-- Insert default categories
INSERT INTO tool_categories (name, sort_order) VALUES
  ('Productivity & Project Management', 1),
  ('Communication & Collaboration', 2),
  ('Design & Creative', 3),
  ('Development & Technical', 4);
