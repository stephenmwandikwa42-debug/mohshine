CREATE TABLE public.service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL DEFAULT ('SR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  service_slug text NOT NULL,
  service_title text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  location text NOT NULL,
  preferred_date date,
  details text NOT NULL,
  contact_method text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.service_requests TO anon;
GRANT SELECT, INSERT, UPDATE ON public.service_requests TO authenticated;
GRANT ALL ON public.service_requests TO service_role;

ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a service request"
ON public.service_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Admins can view service requests"
ON public.service_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update service requests"
ON public.service_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));