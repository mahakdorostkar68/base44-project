# Agent notes — AURELIA

Non-obvious things worth knowing before changing this repo.

## Running & verifying

- `docker compose -f docker-compose.base44.yml up -d --build` starts `db` → `api` (healthy) → `web`.
  The web service is the only published port (3000) and proxies `/api` to `api:4000`.
- Quick health checks: `curl -s localhost:3000/` and `curl -s localhost:3000/api/products/meta`.
- There is no test suite yet. Verify behaviour through the running app; the API endpoints can be
  exercised directly, e.g. `curl -s 'localhost:3000/api/products?category=rings&sort=price-asc'`.
- Dependencies install on container start (`npm install` in each service) into named volumes, so a
  `package.json` change only needs a service restart, not a rebuild.

## Seeding

- `api/src/schema.sql` is applied on every API boot and is idempotent.
- `api/src/seed.js` only seeds when `products` is empty. If you change `seedData.js` and want it to
  take effect, run `docker compose -f docker-compose.base44.yml down -v` (destroys the database).
- The administrator is seeded from `ADMIN_EMAIL` / `ADMIN_PASSWORD`, defaulting to
  `admin@aurelia.com` / `Aurelia2024!`. Change it before any real deployment.

## Images

- `web/public/images` holds ~35 JPEGs, all derived from eight generated editorial stills.
  `hero.jpg` is 2400px wide; product crops are 1000px squares; the Instagram tiles are 700px.
- If you need a new product image, crop an existing still rather than introducing a photo with a
  different light temperature — the consistency is what makes the grid read as art-directed.
- Product rows in the database store image *paths* (`/images/...`), so a swapped file with the same
  name updates the storefront without touching data.

## Gotchas

- Checkout is one big `<form>`; do not nest another `<form>` inside it (a nested form silently
  submits the outer one and triggers a full page navigation). The discount field is a plain `div`.
- Cart and guest wishlist are `localStorage`-backed; a fresh browser profile starts with an empty
  bag. Signed-in wishlists also persist server-side and merge on login.
- `web/vite.config.js` allows the sandbox preview hostname only when `BASE44_PREVIEW_MODE === '1'`.
  Do not hardcode a host — the sandbox hostname changes per environment.
- The mobile header grid (`1fr auto 1fr`) overflows if the brand letter-spacing grows; the
  `max-width: 720px` block in `layout.css` is what keeps the page free of horizontal scroll.
