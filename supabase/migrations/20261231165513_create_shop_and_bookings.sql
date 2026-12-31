-- ROLES
CREATE TYPE public.app_role AS ENUM ('admin', 'staff', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can read their own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- PRODUCTS
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  summary text NOT NULL,
  description text NOT NULL,
  uses text[] NOT NULL DEFAULT '{}',
  pack_size text NOT NULL,
  price_kes numeric(10,2) NOT NULL,
  price_confirmed boolean NOT NULL DEFAULT false,
  image_key text NOT NULL DEFAULT 'hygiene',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
  ON public.products FOR SELECT TO anon, authenticated
  USING (is_active = true);
CREATE POLICY "Admins can manage products"
  ON public.products FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER products_set_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- BOOKINGS
CREATE TABLE public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE DEFAULT 'BK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  service text NOT NULL,
  booking_date date NOT NULL,
  time_slot text NOT NULL,
  property_type text,
  location text NOT NULL,
  notes text,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.bookings TO anon;
GRANT SELECT, INSERT, UPDATE ON public.bookings TO authenticated;
GRANT ALL ON public.bookings TO service_role;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can request a booking"
  ON public.bookings FOR INSERT TO anon, authenticated
  WITH CHECK (true);
CREATE POLICY "Admins can view bookings"
  ON public.bookings FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update bookings"
  ON public.bookings FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER bookings_set_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ORDERS
CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference text NOT NULL UNIQUE DEFAULT 'OR-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  customer_email text NOT NULL,
  delivery_location text NOT NULL,
  notes text,
  total_kes numeric(10,2) NOT NULL DEFAULT 0,
  payment_method text NOT NULL DEFAULT 'mpesa',
  payment_status text NOT NULL DEFAULT 'pending',
  payment_reference text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view orders"
  ON public.orders FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update orders"
  ON public.orders FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER orders_set_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ORDER ITEMS
CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name text NOT NULL,
  pack_size text,
  unit_price_kes numeric(10,2) NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.order_items TO authenticated;
GRANT ALL ON public.order_items TO service_role;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view order items"
  ON public.order_items FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX order_items_order_id_idx ON public.order_items(order_id);
CREATE INDEX bookings_created_at_idx ON public.bookings(created_at DESC);
CREATE INDEX orders_created_at_idx ON public.orders(created_at DESC);

-- SEED PRODUCTS (placeholder prices)
INSERT INTO public.products (slug, name, summary, description, uses, pack_size, price_kes, image_key, sort_order) VALUES
('multipurpose-cleaner', 'Multipurpose Cleaner', 'For routine cleaning of suitable washable surfaces.', 'A general-purpose cleaning liquid for day-to-day cleaning of washable surfaces in homes, offices and institutions. Dilute for routine cleaning or use at full strength on heavier soiling.', ARRAY['Counters and worktops','Washable walls and doors','Tables and desks','General household cleaning'], '5 litres', 850.00, 'liquid-soap', 1),
('dishwashing-liquid', 'Dishwashing Liquid', 'For dishes, kitchen utensils and washable kitchenware.', 'A concentrated dishwashing liquid that cuts through grease on dishes, pots, utensils and kitchenware, for household and commercial kitchens.', ARRAY['Dishes and glassware','Pots and pans','Kitchen utensils','Restaurant and canteen kitchens'], '5 litres', 750.00, 'liquid-soap', 2),
('hand-wash', 'Hand Wash', 'For handwashing stations in homes, offices and institutions.', 'A gentle liquid hand wash for washrooms and handwashing points in homes, offices, schools and other institutions. Suitable for refilling dispensers.', ARRAY['Office washrooms','School handwashing points','Household bathrooms','Reception hand hygiene stations'], '5 litres', 800.00, 'hygiene', 3),
('floor-cleaner', 'Floor Cleaner', 'For routine cleaning of suitable flooring.', 'A floor cleaning liquid for tiles, terrazzo, concrete and other suitable hard flooring. Leaves a clean finish for daily mopping in homes and commercial premises.', ARRAY['Tiled floors','Terrazzo and concrete','Office and shop floors','Apartment common areas'], '5 litres', 900.00, 'liquid-soap', 4),
('toilet-cleaner', 'Toilet Cleaner', 'For toilet bowls and washroom cleaning.', 'A thick toilet cleaner for bowls, urinals and washroom surfaces, formulated to lift stains and leave washrooms fresh.', ARRAY['Toilet bowls','Urinals','Washroom surfaces','Public and office washrooms'], '5 litres', 850.00, 'hygiene', 5),
('glass-cleaner', 'Glass Cleaner', 'For glass, mirrors and suitable reflective surfaces.', 'A streak-free glass cleaner for windows, mirrors, glass partitions and display cabinets in homes, offices and shops.', ARRAY['Windows and glass doors','Mirrors','Office glass partitions','Shop display cabinets'], '5 litres', 800.00, 'hygiene', 6),
('degreaser', 'Degreaser', 'For surfaces affected by oil, grease and heavy dirt.', 'A heavy-duty degreaser for kitchen equipment, workshop surfaces and machinery affected by oil, grease and baked-on dirt.', ARRAY['Commercial kitchen equipment','Workshop floors','Machinery and engine parts','Extraction hoods and grills'], '20 litres', 3200.00, 'industrial', 7),
('disinfectant', 'Disinfectant', 'For hygiene-focused cleaning of suitable surfaces.', 'A surface disinfectant for hygiene-sensitive areas in homes, clinics, schools, kitchens and washrooms. Use as part of routine cleaning where hygiene matters most.', ARRAY['Washrooms and sanitary areas','Clinics and treatment rooms','Food preparation surfaces','High-touch points'], '5 litres', 1100.00, 'disinfectant', 8),
('laundry-products', 'Laundry Products', 'For laundry and fabric-cleaning applications.', 'Liquid laundry detergent and fabric softener for household laundry, hotel linen and institutional laundry operations.', ARRAY['Household laundry','Hotel linen and towels','Institutional laundry','Uniform washing'], '5 litres', 950.00, 'liquid-soap', 9),
('heavy-duty-cleaner', 'Heavy-Duty Cleaner', 'For demanding commercial and industrial applications.', 'An industrial-strength cleaner for factories, warehouses and production facilities where ordinary cleaning products are not strong enough.', ARRAY['Factory floors','Warehouse surfaces','Production equipment','Loading bays'], '20 litres', 3500.00, 'industrial', 10);

REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
