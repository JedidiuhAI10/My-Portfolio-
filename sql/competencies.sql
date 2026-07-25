-- Core Competencies table
-- Run this in your Supabase SQL Editor

-- Create table only if it doesn't exist
CREATE TABLE IF NOT EXISTS competencies (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon_label TEXT NOT NULL DEFAULT 'Mail',
  icon_svg TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Safety (safe to run multiple times)
ALTER TABLE competencies ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any, then recreate
DROP POLICY IF EXISTS "Public read access" ON competencies;
DROP POLICY IF EXISTS "Authenticated full access" ON competencies;

-- Allow public read access
CREATE POLICY "Public read access" ON competencies
  FOR SELECT USING (true);

-- Allow authenticated insert/update/delete
CREATE POLICY "Authenticated full access" ON competencies
  FOR ALL USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Insert default competencies only if table is empty
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM competencies LIMIT 1) THEN
    INSERT INTO competencies (title, description, icon_label, icon_svg, sort_order) VALUES
      ('Email Management', 'Inbox organization, prioritization, and professional correspondence handling.', 'Mail', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>', 1),
      ('Calendar Management', 'Scheduling, appointment coordination, and time management optimization.', 'Calendar', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>', 2),
      ('Data Entry', 'Accurate and efficient data input, database management, and record keeping.', 'File', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>', 3),
      ('Customer Service', 'Exceptional client support, issue resolution, and relationship building.', 'Users', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>', 4),
      ('Social Media Management', 'Content creation, scheduling, engagement, and brand presence growth.', 'Pen', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>', 5),
      ('Communication', 'Clear written and verbal communication across professional channels.', 'Message', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>', 6),
      ('Time Management', 'Efficient task prioritization and meeting tight deadlines consistently.', 'Clock', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>', 7),
      ('Technical Support', 'Hardware/software troubleshooting and user assistance.', 'Zap', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>', 8),
      ('Information Research', 'Thorough data gathering, analysis, and synthesis from multiple sources.', 'Search', '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>', 9);
  END IF;
END $$;
