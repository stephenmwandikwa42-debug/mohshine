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

CREATE POLICY "Admins can view service requests"
ON public.service_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update service requests"
ON public.service_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Anyone can request a booking" ON public.bookings;
CREATE POLICY "Anyone can request a booking"
ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  reference ~ '^BK-[A-F0-9]{8}$'
  AND service IN (
    'Domestic Cleaning',
    'Commercial Cleaning',
    'Industrial Cleaning',
    'Post-Construction Cleaning',
    'Specialist Cleaning',
    'Fumigation',
    'Cleaning Staff',
    'Movers',
    'Cleaning Products Delivery'
  )
  AND time_slot IN ('Morning', 'Midday', 'Afternoon', 'Evening', 'Flexible')
  AND (property_type IS NULL OR property_type IN (
    'House',
    'Apartment',
    'Office',
    'Shop',
    'Factory',
    'Warehouse',
    'School',
    'Hotel or restaurant',
    'Construction site',
    'Other'
  ))
  AND char_length(btrim(location)) BETWEEN 1 AND 500
  AND (notes IS NULL OR char_length(notes) <= 2000)
  AND char_length(btrim(customer_name)) BETWEEN 1 AND 500
  AND char_length(btrim(customer_phone)) BETWEEN 1 AND 500
  AND char_length(btrim(customer_email)) BETWEEN 1 AND 500
  AND customer_email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
  AND status = 'new'
);

DROP POLICY IF EXISTS "Anyone can submit a service request" ON public.service_requests;
CREATE POLICY "Anyone can submit a service request"
ON public.service_requests FOR INSERT TO anon, authenticated
WITH CHECK (
  reference ~ '^SR-[A-F0-9]{8}$'
  AND char_length(btrim(service_slug)) BETWEEN 1 AND 120
  AND char_length(btrim(service_title)) BETWEEN 1 AND 200
  AND char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(btrim(phone)) BETWEEN 1 AND 40
  AND (
    email IS NULL
    OR email = ''
    OR (
      char_length(btrim(email)) <= 255
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    )
  )
  AND char_length(btrim(location)) BETWEEN 1 AND 200
  AND char_length(btrim(details)) BETWEEN 1 AND 2000
  AND contact_method IN ('phone', 'whatsapp', 'email')
  AND status = 'new'
);
