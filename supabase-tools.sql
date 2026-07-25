-- Run this in your Supabase SQL Editor to create the tools table

CREATE TABLE tools (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  url TEXT,
  image TEXT,
  sort_order BIGINT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;

-- Allow anonymous read access (needed for the portfolio to display)
CREATE POLICY "Allow public read access" ON tools
  FOR SELECT USING (true);

-- Allow authenticated users (admin) full access
CREATE POLICY "Allow authenticated full access" ON tools
  FOR ALL USING (auth.role() = 'authenticated');

-- Insert default tool data
INSERT INTO tools (name, category) VALUES
  ('Edworking', 'Productivity & Project Management'),
  ('Podio', 'Productivity & Project Management'),
  ('Pro Cloud Marketing', 'Productivity & Project Management'),
  ('Xinterview Appsumo', 'Productivity & Project Management'),
  ('Zapof', 'Productivity & Project Management'),
  ('Canva', 'Design & Content Creation'),
  ('CapCut', 'Design & Content Creation'),
  ('PicsArt', 'Design & Content Creation'),
  ('Adobe', 'Design & Content Creation'),
  ('Photopea', 'Design & Content Creation'),
  ('Google Workspace', 'Communication & Collaboration'),
  ('Zoom', 'Communication & Collaboration'),
  ('Viber', 'Communication & Collaboration'),
  ('Microsoft Teams', 'Communication & Collaboration'),
  ('Ooma', 'Communication & Collaboration'),
  ('Vumber', 'Communication & Collaboration'),
  ('Unitel Voice', 'Communication & Collaboration'),
  ('Iplum', 'Communication & Collaboration'),
  ('Facebook', 'Social Media & Email Platforms'),
  ('Instagram', 'Social Media & Email Platforms'),
  ('LinkedIn', 'Social Media & Email Platforms'),
  ('TikTok', 'Social Media & Email Platforms');
