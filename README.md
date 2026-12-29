# AURELIA — Fine Jewelry Storefront

A complete luxury jewelry e-commerce site: editorial storefront, product catalogue with
filtering and search, persistent bag, discount codes, demo checkout with real order records,
client accounts and wishlists, newsletter, and a secured admin area for products, orders,
discount codes, subscribers and customers.

## Stack

| Layer | Choice |
| --- | --- |
| Frontend | React 18 + Vite 6 + React Router 6, hand-written CSS design system (no UI kit) |
| Backend | Node 22 + Express 4 (`api/`), REST under `/api` |
| Database | PostgreSQL 16 (`db`), schema + seed applied on API start |
| Images | Static assets in `web/public/images` |

## Running it

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- Storefront: http://localhost:3000 (Vite dev server, hot reload)
- API: http://localhost:4000/api/health (proxied to the storefront as `/api/*`)

The API installs dependencies, applies `api/src/schema.sql` (idempotent) and seeds the catalogue
the first time it starts against an empty database.

To start over with fresh data:

```bash
docker compose -f docker-compose.base44.yml down -v && docker compose -f docker-compose.base44.yml up -d
```

## Admin

The seed creates one administrator:

- Email: `ADMIN_EMAIL` (default `admin@aurelia.com`)
- Password: `ADMIN_PASSWORD` (default `Aurelia2024!`)

**Change these before this app goes anywhere real.** Override them through the environment
(e.g. the platform secret store) rather than editing the seed. Sign in at `/account`, then open
`/admin` for products, orders, discount codes, subscribers and customers.

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | compose (api) | Postgres connection string |
| `AUTH_SECRET` | compose (api) | HMAC key for the session cookie; set a real value in production |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | optional (api) | Credentials for the seeded administrator |
| `BASE44_PREVIEW_MODE` | platform | `"1"` only inside the Base44 sandbox; see below |
| `BASE44_SANDBOX_HOST_DOMAIN` | platform | Sandbox host suffix used to allow the preview hostname |
| `API_PROXY_TARGET` | compose (web) | Where Vite proxies `/api` (default `http://api:4000`) |

### Sandbox-only behaviour

`web/vite.config.js` adds `` `.${BASE44_SANDBOX_HOST_DOMAIN}` `` to Vite's `allowedHosts` **only**
when `BASE44_PREVIEW_MODE === '1'`. The preview proxy forwards a hostname that changes per
sandbox, so the dev server has to accept it. With the flag unset, Vite keeps its default host
protection and nothing else in the app changes.

## Layout

```
api/
  src/index.js          express app, startup (init db → seed → listen)
  src/db.js             pg pool + schema application
  src/schema.sql        tables (products, categories, orders, order_items, customers, reviews,
                        wishlist_items, newsletter_subscribers, discount_codes, contact_messages)
  src/seedData.js       the catalogue: 7 categories, 16 products, discount codes, testimonials
  src/seed.js           idempotent seeding (fills empty tables only)
  src/auth.js           scrypt passwords, HMAC session cookie, requireAuth/requireAdmin
  src/routes/           catalog, account, checkout, admin
web/
  src/styles/           base tokens & primitives, layout shell, commerce surfaces
  src/context/          AuthContext (session), StoreContext (bag, wishlist, UI state)
  src/components/       Header, Footer, ProductCard, QuickView, CartDrawer, SearchOverlay, …
  src/pages/            Home, Shop, Collection(s), Product, Cart, Checkout, Account, Admin, …
  src/lib/content.js    static copy: testimonials, journal articles, policies, size guide
```

## Payments

Checkout is a **demo**: no card details are collected and no payment is taken, but a real order
record is created, stock is decremented and a discount code is consumed. Connect Stripe or PayPal
before taking live payments.

## Data notes

- The bag and guest wishlist live in `localStorage`; a signed-in wishlist is also stored in
  `wishlist_items` and merged on login.
- `seed.js` only runs when `products` is empty, so edits made in the admin area survive restarts.
- Product photography in `web/public/images` is derived from a small set of generated editorial
  stills (cropped and optimised with Pillow) so the catalogue keeps one consistent light and
  palette. Replace the files in place to swap in real product photography.
