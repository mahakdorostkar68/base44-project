-- AURELIA storefront schema
CREATE TABLE IF NOT EXISTS categories (
  id          SERIAL PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  tagline     TEXT,
  description TEXT,
  image       TEXT,
  sort_order  INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id               SERIAL PRIMARY KEY,
  slug             TEXT UNIQUE NOT NULL,
  name             TEXT NOT NULL,
  category_slugs   TEXT[] NOT NULL DEFAULT '{}',
  price            NUMERIC(10,2) NOT NULL,
  compare_at_price NUMERIC(10,2),
  rating           NUMERIC(2,1) DEFAULT 5.0,
  review_count     INT DEFAULT 0,
  material         TEXT,
  jewelry_type     TEXT,
  description      TEXT,
  details          TEXT,
  images           TEXT[] NOT NULL DEFAULT '{}',
  sizes            TEXT[] NOT NULL DEFAULT '{}',
  colors           JSONB NOT NULL DEFAULT '[]',
  badge            TEXT,
  in_stock         BOOLEAN NOT NULL DEFAULT TRUE,
  stock            INT NOT NULL DEFAULT 0,
  featured         BOOLEAN NOT NULL DEFAULT FALSE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS customers (
  id            SERIAL PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name    TEXT,
  last_name     TEXT,
  is_admin      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id              SERIAL PRIMARY KEY,
  number          TEXT UNIQUE NOT NULL,
  customer_id     INT REFERENCES customers(id) ON DELETE SET NULL,
  email           TEXT NOT NULL,
  first_name      TEXT,
  last_name       TEXT,
  address1        TEXT,
  address2        TEXT,
  city            TEXT,
  postal_code     TEXT,
  country         TEXT,
  phone           TEXT,
  shipping_method TEXT,
  subtotal        NUMERIC(10,2) NOT NULL,
  shipping        NUMERIC(10,2) NOT NULL DEFAULT 0,
  discount_code   TEXT,
  discount_amount NUMERIC(10,2) NOT NULL DEFAULT 0,
  total           NUMERIC(10,2) NOT NULL,
  status          TEXT NOT NULL DEFAULT 'pending',
  note            TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INT REFERENCES products(id) ON DELETE SET NULL,
  name       TEXT NOT NULL,
  price      NUMERIC(10,2) NOT NULL,
  quantity   INT NOT NULL,
  size       TEXT,
  color      TEXT,
  image      TEXT
);

CREATE TABLE IF NOT EXISTS reviews (
  id         SERIAL PRIMARY KEY,
  product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  author     TEXT NOT NULL,
  rating     INT NOT NULL,
  body       TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wishlist_items (
  id          SERIAL PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  product_id  INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (customer_id, product_id)
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id         SERIAL PRIMARY KEY,
  email      TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id         SERIAL PRIMARY KEY,
  name       TEXT,
  email      TEXT NOT NULL,
  subject    TEXT,
  message    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS discount_codes (
  id           SERIAL PRIMARY KEY,
  code         TEXT UNIQUE NOT NULL,
  type         TEXT NOT NULL DEFAULT 'percent',
  value        NUMERIC(10,2) NOT NULL,
  min_subtotal NUMERIC(10,2) NOT NULL DEFAULT 0,
  active       BOOLEAN NOT NULL DEFAULT TRUE,
  uses         INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_category_idx ON products USING GIN (category_slugs);
CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items (order_id);
