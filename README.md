# BrightNexa AI System

A premium real estate investment platform for Dubai — editorial layout, AI-assisted property
matching, immersive room-by-room virtual tours and a full portfolio with filtering.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (design tokens in `tailwind.config.js`)
- React Router for the page structure
- Inter (self-hosted via `@fontsource-variable/inter`)
- Lucide line icons

## Pages

| Route | Description |
| --- | --- |
| `/` | Hero with property search, featured properties, 3D virtual tours, why-invest, about, consultation form |
| `/properties` | Full portfolio with location, type, price, status, bedroom, bathroom and size filters (URL-driven) |
| `/properties/:slug` | Property details: gallery, description, features, amenities, specifications, floor plan, map, similar properties, sticky inquiry panel |
| `/wishlist` | Saved properties (stored in the browser) |
| `/privacy`, `/terms` | Legal pages |

## Data

Property inventory lives in `src/data/properties.ts` — a typed `Property[]` with gallery images,
specifications, map pin coordinates and search helpers. Adding a property is a single object in that
array; cards, search, filters, similar properties and the assistant all read from it.

Images are local files in `public/images` so the site has no third-party image dependencies.

## Behaviour notes

- The wishlist persists in `localStorage`; there is no account system.
- The property assistant is deterministic matching over the inventory (`src/lib/assistant.ts`) and is
  labelled in the UI as inventory matching, not a generative AI service.
- Enquiry and consultation forms validate and confirm in the browser; they are not yet connected to a
  CRM or mailbox.
- Map previews are a lightweight vector rendering (`src/components/MapPreview.tsx`) with zoom
  controls — no tile provider or API key.
- Virtual tours are a room-by-room image experience with a fullscreen viewer; full 360° panoramas are
  noted as available on request rather than simulated.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-check + production build
npm run typecheck
```
