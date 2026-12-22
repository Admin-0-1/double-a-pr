-- Supabase Storage cache headers for egress reduction
-- Run this in Supabase SQL Editor

-- 1. Update existing objects in testimonial-avatars bucket
UPDATE storage.objects
SET metadata = metadata || '{"cacheControl": "public, max-age=31536000, immutable"}'::jsonb
WHERE bucket_id = 'testimonial-avatars'
  AND (metadata->>'cacheControl') IS NULL;

-- 2. Set default cache control for future uploads via policy
-- (This requires a trigger or can be set per-upload in the app)

-- 3. Create a helper function to ensure cache headers on insert
CREATE OR REPLACE FUNCTION public.set_storage_cache_control()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.bucket_id = 'testimonial-avatars' THEN
    NEW.metadata = COALESCE(NEW.metadata, '{}'::jsonb) ||
      '{"cacheControl": "public, max-age=31536000, immutable"}'::jsonb;
  END IF;
  RETURN NEW;
END;
$$;

-- 4. Create trigger to auto-set cache control on insert
DROP TRIGGER IF EXISTS set_cache_control_on_insert ON storage.objects;
CREATE TRIGGER set_cache_control_on_insert
  BEFORE INSERT ON storage.objects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_storage_cache_control();

-- 5. Verify the trigger works
SELECT * FROM storage.objects WHERE bucket_id = 'testimonial-avatars' LIMIT 5;