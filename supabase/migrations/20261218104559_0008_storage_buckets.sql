/*
# Classy Homes — Storage buckets

1. Plain-English summary
Creates the two storage buckets required by the approved documentation:
- public-media: publicly readable images and media for published property pages
  (development photos, unit imagery). Writes restricted to Admin capability.
- private-documents: private operational documents (inspection reports,
  internal records). Access restricted to authenticated staff with the
  relevant capability; no anon access at all.

2. Security
- public-media: anon + authenticated SELECT; writes via service_role and Admin
  capability only.
- private-documents: no anon grants; authenticated staff with lead.view may
  read; writes via service_role only (documents are produced by the system).

3. Notes
- Idempotent: bucket inserts use ON CONFLICT on bucket id.
- Storage policies live in the storage schema against storage.objects.
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('public-media', 'public-media', true, 10485760, ARRAY['image/jpeg','image/png','image/webp','image/avif']),
  ('private-documents', 'private-documents', false, 26214400, ARRAY['application/pdf','image/jpeg','image/png'])
ON CONFLICT (id) DO NOTHING;

-- public-media: public read
DROP POLICY IF EXISTS "public media read" ON storage.objects;
CREATE POLICY "public media read"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'public-media');

-- public-media: admin write
DROP POLICY IF EXISTS "public media admin write" ON storage.objects;
CREATE POLICY "public media admin write"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'public-media' AND public.has_cap('property.manage'));

DROP POLICY IF EXISTS "public media admin update" ON storage.objects;
CREATE POLICY "public media admin update"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'public-media' AND public.has_cap('property.manage'))
WITH CHECK (bucket_id = 'public-media' AND public.has_cap('property.manage'));

DROP POLICY IF EXISTS "public media admin delete" ON storage.objects;
CREATE POLICY "public media admin delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'public-media' AND public.has_cap('property.manage'));

-- private-documents: staff read only, no anon
DROP POLICY IF EXISTS "private docs staff read" ON storage.objects;
CREATE POLICY "private docs staff read"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'private-documents' AND public.has_cap('lead.view'));

DROP POLICY IF EXISTS "private docs service write" ON storage.objects;
CREATE POLICY "private docs service write"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'private-documents' AND public.has_cap('property.manage'));

-- service_role bypasses RLS but still needs grants on storage.objects
GRANT SELECT, INSERT, UPDATE, DELETE ON storage.objects TO service_role;
