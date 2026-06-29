-- ============================================================
-- Sports Kitchen — Supabase Schema
-- Run this entire file in: Supabase Dashboard → SQL Editor
-- ============================================================

-- Users
CREATE TABLE IF NOT EXISTS users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT UNIQUE NOT NULL,
  phone       TEXT NOT NULL,
  password    TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Meals
CREATE TABLE IF NOT EXISTS meals (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                TEXT NOT NULL,
  description         TEXT NOT NULL,
  price               NUMERIC(10, 2) NOT NULL,
  category            TEXT NOT NULL CHECK (category IN ('pre-workout', 'post-workout', 'recovery', 'maintenance')),
  image               TEXT NOT NULL,
  images              TEXT[] DEFAULT '{}',
  macros              JSONB NOT NULL DEFAULT '{}',
  ingredients         JSONB DEFAULT '[]',
  tags                TEXT[] DEFAULT '{}',
  is_vegan            BOOLEAN DEFAULT FALSE,
  is_vegetarian       BOOLEAN DEFAULT FALSE,
  is_gluten_free      BOOLEAN DEFAULT FALSE,
  is_keto             BOOLEAN DEFAULT FALSE,
  is_dairy_free       BOOLEAN DEFAULT FALSE,
  preparation_time    INT DEFAULT 30,
  serving_size        TEXT DEFAULT '1 portion',
  availability        BOOLEAN DEFAULT TRUE,
  rating_average      NUMERIC(3, 2) DEFAULT 0,
  rating_count        INT DEFAULT 0,
  nutritionist_notes  TEXT,
  best_for            TEXT[] DEFAULT '{}',
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id                TEXT UNIQUE NOT NULL,
  user_id                 UUID REFERENCES users(id) NOT NULL,
  total_amount            NUMERIC(10, 2) NOT NULL,
  delivery_address        JSONB DEFAULT '{}',
  status                  TEXT DEFAULT 'pending'
                            CHECK (status IN ('pending','confirmed','preparing','ready','picked-up','in-transit','delivered','cancelled')),
  payment_status          TEXT DEFAULT 'pending'
                            CHECK (payment_status IN ('pending','paid','failed','refunded')),
  payment_method          TEXT DEFAULT 'cod'
                            CHECK (payment_method IN ('card','upi','wallet','cod')),
  delivery_partner        JSONB,
  special_instructions    TEXT,
  estimated_delivery_time TIMESTAMPTZ,
  actual_delivery_time    TIMESTAMPTZ,
  rating                  JSONB,
  nutrition_summary       JSONB DEFAULT '{}',
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);

-- Order Items (line items linking an order to meals)
CREATE TABLE IF NOT EXISTS order_items (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  meal_id         UUID REFERENCES meals(id) NOT NULL,
  quantity        INT NOT NULL CHECK (quantity >= 1),
  price           NUMERIC(10, 2) NOT NULL,
  customizations  TEXT[] DEFAULT '{}'
);

-- Order Timeline (status history)
CREATE TABLE IF NOT EXISTS order_timeline (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id  UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  status    TEXT NOT NULL,
  note      TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Full-text search index on meals
CREATE INDEX IF NOT EXISTS meals_fts_idx
  ON meals USING gin(to_tsvector('english', name || ' ' || description));

-- Auto-update updated_at for orders and meals
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS meals_updated_at ON meals;
CREATE TRIGGER meals_updated_at
  BEFORE UPDATE ON meals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

DROP TRIGGER IF EXISTS orders_updated_at ON orders;
CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
