# NeuShop

A modern full-stack Indian ecommerce super-app inspired by Tata Neu and Myntra. Multi-category shopping with cart, checkout, and product discovery across Electronics, Fashion, Mobiles, Beauty, Sports, and more.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/neu-shop run dev` — run the frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, TailwindCSS, Framer Motion, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth)
- `lib/db/src/schema/products.ts` — all DB tables (products, categories, banners, cart_items, orders, order_items)
- `artifacts/api-server/src/routes/` — all API route handlers
- `artifacts/neu-shop/src/` — React frontend

## Architecture decisions

- Cart uses a UUID sessionId stored in localStorage — no auth required
- Products use Drizzle ORM with explicit numeric parsing (Drizzle returns numeric columns as strings)
- Route handlers split by domain: products, categories, banners, cart, orders, stats
- Frontend uses `@workspace/api-client-react` generated hooks exclusively for all API calls

## Product

- Home page with hero banner carousel, category browsing, featured/new products, stats
- Product listing with filters (category, price, sort) and search
- Product detail page with add-to-cart
- Cart management with quantity controls and order summary
- Checkout with delivery form and order confirmation
- 17 seeded products across 8 categories; 3 hero banners

## User preferences

_Populate as you build._

## Gotchas

- Drizzle returns `numeric` columns as strings — always parseFloat before returning from routes
- Run `pnpm run typecheck:libs` after changing any `lib/*` package before checking artifacts
- `noImplicitReturns: true` is set — all route handlers need explicit `return;` after early exits (not `return res.status().json()`)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
