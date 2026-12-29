# Bazaar: web client

Next.js client for the API in `../E-Commerce-api`. Tasks: [docs/tasks.md](docs/tasks.md).

## Run

1. Start the API (port 8000).
2. `npm install`
3. Copy `.env.example` to `.env`.
4. `npm run dev`, then open http://localhost:3000

Other scripts: `npm run lint`, `npm run build`, `npm start`, `npm run format`.

## Demo data

With the API running and the first admin already created:

```
npm run seed
```

It reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the backend's `.env`, then creates categories, products with stock, shipping zones and coupons (`WELCOME10`, `SAVE100`) through the admin endpoints. Product data comes from dummyjson.com; prices and stock are made up.
