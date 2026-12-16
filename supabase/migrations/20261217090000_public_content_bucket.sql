-- Public storage bucket for files uploaded from the admin panel (images, CV PDF).
-- Anyone can read files (they are shown on the public site); only admins can
-- upload, replace or delete them. Safe to run more than once.

INSERT INTO storage.buckets (id, name, public)
VALUES ('content', 'content', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "content_public_read" ON storage.objects;
CREATE POLICY "content_public_read" ON storage.objects
  FOR SELECT USING (bucket_id = 'content');

DROP POLICY IF EXISTS "content_admin_insert" ON storage.objects;
CREATE POLICY "content_admin_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'content' AND (SELECT public.has_role((SELECT auth.uid()), 'admin')));

DROP POLICY IF EXISTS "content_admin_update" ON storage.objects;
CREATE POLICY "content_admin_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'content' AND (SELECT public.has_role((SELECT auth.uid()), 'admin')))
  WITH CHECK (bucket_id = 'content' AND (SELECT public.has_role((SELECT auth.uid()), 'admin')));

DROP POLICY IF EXISTS "content_admin_delete" ON storage.objects;
CREATE POLICY "content_admin_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'content' AND (SELECT public.has_role((SELECT auth.uid()), 'admin')));
