# Commerce

Monorepo for an e-commerce web + mobile app.

## Structure

```
apps/
  web/        React + Vite + TypeScript + Tailwind
  mobile/     Expo + TypeScript + NativeWind
packages/
  types/      Shared domain types (Product, Cart, Order, ...)
  utils/      Pure helpers (price formatting, slugify, zod schemas)
  api-client/ Typed API client + React Query hooks (mock data for now)
  config/     Shared tailwind preset, tsconfig, etc.
```

## Getting started

```bash
pnpm install
pnpm web      # start the web app
pnpm mobile   # start the Expo dev server
```

Backend lives in `backend/` and is added later. Today the api-client returns
mock data so both apps can be built end-to-end.
