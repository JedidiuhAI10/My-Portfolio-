-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor)
-- Creates a storage bucket for portfolio image uploads

-- 1. Create the bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-images', 'portfolio-images', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Allow public read access to all images
CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio-images');

-- 3. Allow authenticated users to upload images
CREATE POLICY "Authenticated Users Can Upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);

-- 4. Allow authenticated users to update images
CREATE POLICY "Authenticated Users Can Update"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);

-- 5. Allow authenticated users to delete images
CREATE POLICY "Authenticated Users Can Delete"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'portfolio-images'
  AND auth.role() = 'authenticated'
);
