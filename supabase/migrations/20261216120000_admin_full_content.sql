-- Full content control from the admin panel.
-- 1. Projects and blog posts get room for their rich detail (charts, code,
--    stack, editorial blocks) so every existing item can live in the database.
-- 2. site_content holds the remaining editable sections (CV, About, Home,
--    Gallery, settings) as one JSON document per key.
-- Safe to run more than once.

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS details jsonb NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.blog_posts
  ADD COLUMN IF NOT EXISTS details jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS blocks jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE TABLE IF NOT EXISTS public.site_content (
  key text PRIMARY KEY,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_content TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone reads site content" ON public.site_content;
CREATE POLICY "Anyone reads site content" ON public.site_content
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins insert site content" ON public.site_content;
CREATE POLICY "Admins insert site content" ON public.site_content
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

DROP POLICY IF EXISTS "Admins update site content" ON public.site_content;
CREATE POLICY "Admins update site content" ON public.site_content
  FOR UPDATE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

DROP POLICY IF EXISTS "Admins delete site content" ON public.site_content;
CREATE POLICY "Admins delete site content" ON public.site_content
  FOR DELETE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE OR REPLACE FUNCTION public.touch_site_content()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS touch_site_content ON public.site_content;
CREATE TRIGGER touch_site_content
  BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION public.touch_site_content();
