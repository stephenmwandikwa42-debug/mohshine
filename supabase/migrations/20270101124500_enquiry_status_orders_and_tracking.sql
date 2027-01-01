-- The steps an enquiry goes through, the same for bookings, orders and requests.
ALTER TABLE public.bookings ADD CONSTRAINT bookings_status_known
  CHECK (status IN ('new', 'called', 'confirmed', 'on_the_way', 'done', 'cancelled'));
ALTER TABLE public.orders ADD CONSTRAINT orders_status_known
  CHECK (status IN ('new', 'called', 'confirmed', 'on_the_way', 'done', 'cancelled'));
ALTER TABLE public.service_requests ADD CONSTRAINT service_requests_status_known
  CHECK (status IN ('new', 'called', 'confirmed', 'on_the_way', 'done', 'cancelled'));
ALTER TABLE public.orders ADD CONSTRAINT orders_payment_status_known
  CHECK (payment_status IN ('pending', 'paid'));

CREATE UNIQUE INDEX service_requests_reference_key ON public.service_requests (reference);
CREATE INDEX service_requests_created_at_idx ON public.service_requests (created_at DESC);

-- A visitor places an order. Prices always come from the products table, never from the visitor.
CREATE FUNCTION public.place_order(
  p_name text, p_phone text, p_email text, p_location text, p_notes text, p_items jsonb
) RETURNS TABLE (reference text, total_kes numeric)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_id uuid;
  v_reference text;
  v_total numeric(10, 2);
BEGIN
  IF char_length(btrim(coalesce(p_name, ''))) NOT BETWEEN 1 AND 200
    OR char_length(btrim(coalesce(p_phone, ''))) NOT BETWEEN 7 AND 40
    OR char_length(btrim(coalesce(p_location, ''))) NOT BETWEEN 1 AND 500
    OR char_length(coalesce(p_email, '')) > 255
    OR coalesce(p_email, '') !~ '^[^[:space:]@]+@[^[:space:]@]+[.][^[:space:]@]+$'
    OR char_length(coalesce(p_notes, '')) > 2000
  THEN
    RAISE EXCEPTION 'Please check the delivery details.' USING ERRCODE = '22023';
  END IF;
  IF p_items IS NULL OR jsonb_typeof(p_items) <> 'array' OR jsonb_array_length(p_items) NOT BETWEEN 1 AND 50 THEN
    RAISE EXCEPTION 'Your basket is empty.' USING ERRCODE = '22023';
  END IF;
  IF (SELECT count(*) FROM public.orders o
      WHERE o.customer_phone = btrim(p_phone) AND o.created_at > now() - interval '10 minutes') >= 5 THEN
    RAISE EXCEPTION 'Too many orders in a short time.' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.orders (customer_name, customer_phone, customer_email, delivery_location, notes)
  VALUES (btrim(p_name), btrim(p_phone), btrim(p_email), btrim(p_location), nullif(btrim(p_notes), ''))
  RETURNING id, orders.reference INTO v_id, v_reference;

  INSERT INTO public.order_items (order_id, product_id, product_name, pack_size, unit_price_kes, quantity)
  SELECT v_id, p.id, p.name, p.pack_size, p.price_kes, least(greatest(sum(i.quantity), 1), 999)
  FROM jsonb_to_recordset(p_items) AS i(slug text, quantity integer)
  JOIN public.products p ON p.slug = i.slug AND p.is_active
  GROUP BY p.id;

  SELECT sum(oi.unit_price_kes * oi.quantity) INTO v_total
  FROM public.order_items oi WHERE oi.order_id = v_id;
  IF v_total IS NULL THEN
    RAISE EXCEPTION 'None of the selected products are available.' USING ERRCODE = '22023';
  END IF;

  UPDATE public.orders SET total_kes = v_total WHERE id = v_id;
  RETURN QUERY SELECT v_reference, v_total;
END;
$$;

-- A customer checks progress. Both the reference and the phone number must match; no personal details are returned.
CREATE FUNCTION public.track_enquiry(p_reference text, p_phone text)
RETURNS TABLE (kind text, title text, status text, day date, slot text, created_at timestamptz)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  WITH asked AS (
    SELECT upper(btrim(p_reference)) AS ref,
           right(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), 9) AS phone
  ), found AS (
    SELECT 'booking' AS kind, b.service AS title, b.status, b.booking_date AS day, b.time_slot AS slot,
           b.created_at, b.customer_phone AS phone
    FROM public.bookings b, asked WHERE b.reference = asked.ref
    UNION ALL
    SELECT 'order', 'Cleaning products', o.status, NULL, NULL, o.created_at, o.customer_phone
    FROM public.orders o, asked WHERE o.reference = asked.ref
    UNION ALL
    SELECT 'request', s.service_title, s.status, s.preferred_date, NULL, s.created_at, s.phone
    FROM public.service_requests s, asked WHERE s.reference = asked.ref
  )
  SELECT f.kind, f.title, f.status, f.day, f.slot, f.created_at
  FROM found f, asked
  WHERE char_length(asked.phone) = 9
    AND right(regexp_replace(f.phone, '\D', '', 'g'), 9) = asked.phone;
$$;

REVOKE ALL ON FUNCTION public.place_order(text, text, text, text, text, jsonb) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.track_enquiry(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.place_order(text, text, text, text, text, jsonb) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.track_enquiry(text, text) TO anon, authenticated;
