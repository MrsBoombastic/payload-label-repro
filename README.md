# Payload: hasMany relationship shows "Untitled - ID" after ~1000 values

Minimal reproduction for a bug in Payload 3.96.0 (and 4.0.0-beta.14).

When a `hasMany` relationship field holds more than about 1000 values, the admin panel only resolves the titles of the first ~996. Every later value is shown as `Untitled - ID: <id>`.

The Relationship field loads all titles in one request (`where[id][in][0..n]`). The server parses the query with `qs.parse(..., { arrayLimit: 1000, depth: 10 })` but leaves `parameterLimit` at the qs default of 1000, so every parameter after the 1000th is silently dropped.

## Steps

1. Start MongoDB, for example `docker run -d -p 27017:27017 mongo`.
2. `cp .env.example .env` (change `DATABASE_URI` if needed).
3. `pnpm install`
4. `pnpm seed` creates 1500 `members` and one product that references all of them (`COUNT=1500` by default).
5. `pnpm dev`, log in at http://localhost:3000/admin as `dev@payloadcms.com` / `test`.
6. Open **Products → Product with 1500 members**.

**Actual:** values 1 to 996 show the member's email. Values 997 to 1500 show `Untitled - ID: …`.

**Expected:** all 1500 values show the member's email.

The relevant config is in [`src/payload.config.ts`](src/payload.config.ts).
