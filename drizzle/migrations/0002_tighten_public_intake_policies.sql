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
  AND customer_email ~ '^[^[:space:]@]+@[^[:space:]@]+\\.[^[:space:]@]+$'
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
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\\.[^[:space:]@]+$'
    )
  )
  AND char_length(btrim(location)) BETWEEN 1 AND 200
  AND (details IS NOT NULL AND char_length(btrim(details)) BETWEEN 1 AND 2000)
  AND contact_method IN ('phone', 'whatsapp', 'email')
  AND status = 'new'
);