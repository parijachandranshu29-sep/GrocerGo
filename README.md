# GrocerGo — Grocery Delivery App with Booking & Live Tracking

A from-scratch grocery delivery app: React + Spring Boot + PostgreSQL (defaults to an
embedded database for zero-setup local dev). Guest checkout — no login required — with
order booking and live status tracking over WebSocket.

```
grocergo/
  backend/     ← Spring Boot API (Java 17, Maven)
  frontend/    ← React + Vite app
```

## Design decisions

- **Real product photography**: 10 products using real stock photos (Pexels, free-to-use),
  not icon-style illustrations — apples, bananas, oranges, avocados, tomatoes, carrots,
  milk, cheese, eggs, and bread.
- **New visual identity**: deep teal + warm coral color scheme, rounded card-based product
  grid, dark navbar, centered search-first homepage.
- **Guest checkout**: no login/signup — go straight from cart to the address form, then to
  live tracking. Orders are looked up later by order ID + the phone number used at checkout.
- **Tracking style**: a clean 4-step status timeline (Booked → Confirmed → Out for Delivery
  → Delivered), auto-progressing live over WebSocket — no map, kept simple.
- **Database**: defaults to an embedded H2 database so it runs instantly with zero install.
  PostgreSQL support is fully wired in — see below to point it at a real Postgres database.

## Open in VS Code

1. File → Open Folder → select this `grocergo` folder.
2. Open two terminals.

### Terminal 1 — backend
```bash
cd backend
mvn spring-boot:run
```
Wait for `Started GrocerGoApplication`. Verify: `http://localhost:8080/api/products` should
return 10 products as JSON.

### Terminal 2 — frontend
```bash
cd frontend
npm install
npm run dev
```
Open the printed `localhost:5173` link.

## Try it

1. Browse products, search, filter by category, add items to your cart.
2. Cart → **Proceed to Book Order** → this goes straight to the address form (no login).
3. Fill in name, phone, and delivery address → **Book Order**.
4. Watch the status move **Booked → Confirmed → Out for Delivery → Delivered** live over
   about 50 seconds, no refresh needed.
5. To check on an order later, visit `/track/<order-id>` and enter the phone number used
   at checkout.

## Switching to real PostgreSQL

By default it uses an embedded database so it runs with zero setup. To use real PostgreSQL
instead (locally installed, or a free cloud instance like Render's managed Postgres), set
these 4 environment variables before running `mvn spring-boot:run`:

```
DB_URL=jdbc:postgresql://<host>:<port>/<database>
DB_USERNAME=<your-postgres-username>
DB_PASSWORD=<your-postgres-password>
DB_DRIVER=org.postgresql.Driver
```

Tables and the product catalog are created and seeded automatically on startup either way.

## Deploying (Render)

1. Push this project to a new GitHub repo.
2. Render → **New Web Service** → connect repo → Root Directory: `backend` → Language:
   **Docker** (Dockerfile included) → add env var `CORS_ORIGINS` (your frontend's URL, set
   after step 3) and, if using real Postgres, the 4 `DB_*` variables above.
3. Render → **New Static Site** → connect repo → Root Directory: `frontend` → Build Command:
   `npm install && npm run build` → Publish Directory: `dist` → add env var `VITE_API_URL`
   = your backend's URL from step 2.
4. Go back and update `CORS_ORIGINS` on the backend to your real frontend URL, then redeploy.
