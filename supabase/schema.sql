-- ============================================================
-- ABHI GLOBAL EXPORTS — Supabase PostgreSQL Schema & RLS
-- Run this script in your Supabase Project -> SQL Editor
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Orders & Bookings Table (Zero-Payment Bulk RFQs & 1kg Quality Samples)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  order_type TEXT NOT NULL CHECK (order_type IN ('BULK_RFQ', 'SAMPLE_1KG')),
  buyer_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  buyer_email TEXT NOT NULL,
  buyer_phone TEXT NOT NULL,
  country TEXT NOT NULL,
  destination_port TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  packaging TEXT NOT NULL DEFAULT '20kg Jute Bag',
  incoterm TEXT NOT NULL DEFAULT 'CIF',
  notes TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACCEPTED', 'DECLINED')),
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders (status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON public.orders (created_at DESC);

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_orders_updated_at ON public.orders;
CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2. Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Live Spot Prices & Crop Stock Status Table
CREATE TABLE IF NOT EXISTS public.dynamic_prices (
  product_id TEXT PRIMARY KEY,
  spot_price_usd_mt NUMERIC(10, 2) NOT NULL DEFAULT 3200.00,
  crop_status TEXT NOT NULL DEFAULT 'In Stock (2026 Fresh Crop)',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed initial dynamic prices for all 11 export varieties
INSERT INTO public.dynamic_prices (product_id, spot_price_usd_mt, crop_status)
VALUES
  ('teja-s17', 3850.00, 'In Stock (2026 Fresh Crop)'),
  ('byadgi', 4450.00, 'In Stock (2026 Fresh Crop)'),
  ('sannam-s4', 3250.00, 'In Stock (2026 Fresh Crop)'),
  ('341', 3550.00, 'In Stock (2026 Fresh Crop)'),
  ('334', 3150.00, 'In Stock (2026 Fresh Crop)'),
  ('guntur', 3400.00, 'In Stock (2026 Fresh Crop)'),
  ('kashmiri', 4950.00, 'Limited Harvest Allocation'),
  ('mundu', 3900.00, 'In Stock (2026 Fresh Crop)'),
  ('tomato-chilli', 3600.00, 'In Stock (2026 Fresh Crop)'),
  ('bird-eye', 6400.00, 'Organic Hill Lot Available'),
  ('wrinkle-chilli', 3750.00, 'In Stock (2026 Fresh Crop)')
ON CONFLICT (product_id) DO NOTHING;

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Replace 'abhinavchandra.lakavath@gmail.com' if you change ADMIN_EMAIL
-- ============================================================
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dynamic_prices ENABLE ROW LEVEL SECURITY;

-- Public can INSERT new orders (Zero-friction booking)
DROP POLICY IF EXISTS "Public insert orders" ON public.orders;
CREATE POLICY "Public insert orders"
  ON public.orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated Admin can SELECT or UPDATE orders
DROP POLICY IF EXISTS "Admin select orders" ON public.orders;
CREATE POLICY "Admin select orders"
  ON public.orders
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com');

DROP POLICY IF EXISTS "Admin update orders" ON public.orders;
CREATE POLICY "Admin update orders"
  ON public.orders
  FOR UPDATE
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com');

-- Public can subscribe to newsletter
DROP POLICY IF EXISTS "Public insert newsletter" ON public.newsletter_subscribers;
CREATE POLICY "Public insert newsletter"
  ON public.newsletter_subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only Admin can read subscribers
DROP POLICY IF EXISTS "Admin select newsletter" ON public.newsletter_subscribers;
CREATE POLICY "Admin select newsletter"
  ON public.newsletter_subscribers
  FOR SELECT
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com');

-- Everyone can view live spot prices; only Admin can update them
DROP POLICY IF EXISTS "Public read dynamic_prices" ON public.dynamic_prices;
CREATE POLICY "Public read dynamic_prices"
  ON public.dynamic_prices
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admin upsert dynamic_prices" ON public.dynamic_prices;
CREATE POLICY "Admin upsert dynamic_prices"
  ON public.dynamic_prices
  FOR ALL
  TO authenticated
  USING ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com')
  WITH CHECK ((auth.jwt() ->> 'email') = 'abhinavchandra.lakavath@gmail.com');
