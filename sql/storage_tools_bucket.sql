-- Supabase Storage - Allow tool images in existing portfolio-images bucket
-- Run this in your Supabase SQL Editor

-- Make sure the portfolio-images bucket is public (if not already)
UPDATE storage.buckets
SET public = true
WHERE id = 'portfolio-images';

-- Storage policies for portfolio-images bucket
-- Allow public read access
DROP POLICY IF EXISTS "Public read access" ON storage.objects;
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio-images');

-- Allow authenticated insert
DROP POLICY IF EXISTS "Authenticated insert" ON storage.objects;
CREATE POLICY "Authenticated insert"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'portfolio-images');

-- Allow authenticated update
DROP POLICY IF EXISTS "Authenticated update" ON storage.objects;
CREATE POLICY "Authenticated update"
ON storage.objects FOR UPDATE
USING (bucket_id = 'portfolio-images');

-- Allow authenticated delete
DROP POLICY IF EXISTS "Authenticated delete" ON storage.objects;
CREATE POLICY "Authenticated delete"
ON storage.objects FOR DELETE
USING (bucket_id = 'portfolio-images');
