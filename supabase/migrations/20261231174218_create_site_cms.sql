-- Edited website text, photos and contact details. Anything not in here uses the default in the code.
CREATE TABLE public.site_content (
  kind text NOT NULL CHECK (kind IN ('text', 'image', 'settings')),
  key text NOT NULL CHECK (char_length(key) BETWEEN 1 AND 2000),
  value jsonb NOT NULL CHECK (pg_column_size(value) < 20000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  PRIMARY KEY (kind, key)
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.site_content FROM anon, authenticated;
GRANT SELECT (kind, key, value, updated_at) ON public.site_content TO anon, authenticated;
GRANT INSERT (kind, key, value), UPDATE (kind, key, value), DELETE ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;

CREATE POLICY "Anyone can read site content"
  ON public.site_content FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add site content"
  ON public.site_content FOR INSERT TO authenticated
  WITH CHECK (public.has_role((SELECT auth.uid()), 'admin'));
CREATE POLICY "Admins can change site content"
  ON public.site_content FOR UPDATE TO authenticated
  USING (public.has_role((SELECT auth.uid()), 'admin'))
  WITH CHECK (public.has_role((SELECT auth.uid()), 'admin'));
CREATE POLICY "Admins can remove site content"
  ON public.site_content FOR DELETE TO authenticated
  USING (public.has_role((SELECT auth.uid()), 'admin'));

CREATE OR REPLACE FUNCTION public.stamp_site_content()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  NEW.updated_by = auth.uid();
  RETURN NEW;
END;
$$;

CREATE TRIGGER site_content_stamp
  BEFORE INSERT OR UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION public.stamp_site_content();

-- Products: own photo, and where each one is used (drives the shop filters).
ALTER TABLE public.products
  ADD COLUMN image_url text CHECK (image_url IS NULL OR image_url LIKE 'https://%'),
  ADD COLUMN areas text[] NOT NULL DEFAULT '{}',
  ADD CONSTRAINT products_price_positive CHECK (price_kes >= 0);

UPDATE public.products SET areas = CASE slug
  WHEN 'dishwashing-liquid' THEN ARRAY['Kitchen']
  WHEN 'multipurpose-cleaner' THEN ARRAY['Kitchen', 'Floors & surfaces']
  WHEN 'degreaser' THEN ARRAY['Kitchen', 'Factory & workshop']
  WHEN 'disinfectant' THEN ARRAY['Kitchen', 'Washrooms', 'Floors & surfaces']
  WHEN 'toilet-cleaner' THEN ARRAY['Washrooms']
  WHEN 'hand-wash' THEN ARRAY['Washrooms']
  WHEN 'floor-cleaner' THEN ARRAY['Floors & surfaces']
  WHEN 'glass-cleaner' THEN ARRAY['Floors & surfaces']
  WHEN 'laundry-products' THEN ARRAY['Laundry']
  WHEN 'heavy-duty-cleaner' THEN ARRAY['Factory & workshop']
  ELSE '{}'::text[] END;

-- Uploaded photos: public to view, admin only to add or remove.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('site-media', 'site-media', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']);

CREATE POLICY "Admins can list site media"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'site-media' AND public.has_role((SELECT auth.uid()), 'admin'));
CREATE POLICY "Admins can upload site media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'site-media' AND public.has_role((SELECT auth.uid()), 'admin'));
CREATE POLICY "Admins can remove site media"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'site-media' AND public.has_role((SELECT auth.uid()), 'admin'));
