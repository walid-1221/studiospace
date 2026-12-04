# StudioSpace / Deskly — Project Study Guide

A complete walkthrough of the frontend and backend work in this project: what it does,
how the pieces fit together, the auth flow, the bugs that were fixed, and the concepts
worth studying for a viva / presentation.

---

## 1. What the project is

**StudioSpace** (branded **Deskly** in the UI) is a co-working space marketplace.

Users can:

- Browse all listed workspaces (carousel on the home page, grid on `/workspace`).
- View a single workspace detail page.
- Sign up / sign in (email + password, optional Google).
- Book a workspace (stored locally per user).
- Add their own workspaces to the marketplace.
- See and delete their own listings (`/my-workspace`).
- Manage their profile name and avatar.

It is split into **two independently deployed apps**:

| Part     | Tech                                        | URL                                        |
| -------- | ------------------------------------------- | ------------------------------------------ |
| Client   | Next.js 16 (App Router, React 19)           | https://studiospace-eta.vercel.app         |
| Server   | Express 5 on Vercel Serverless              | https://studiospace-server-flax.vercel.app |
| Database | MongoDB (shared Atlas cluster, db `studiospace`) | —                                      |

Both rely on the **same MongoDB database**. The client owns the Better Auth tables and
the auth endpoints; the server owns the workspace REST API.

---

## 2. Tech stack

### Client (`studiospace-client`)

- **Next.js 16.4.6** with the App Router, Turbopack dev server.
- **React 19.3** + **React Compiler** enabled (`reactCompiler: true`).
- **TypeScript**.
- **Tailwind CSS v4.3.3** wired through the Turbopack loader (`@tailwindcss/turbopack`),
  not PostCSS. There is **no `tailwind.config.*`**; theme tokens live in
  `src/app/globals.css`.
- **shadcn/ui** in the `base-nova` style, built on **`@base-ui/react`** primitives
  (not Radix). See `components.json`.
- **Better Auth 1.7.29** (MongoDB adapter + `jwt` plugin + `nextCookies`).
- **mongodb 7.9.1** driver (used server-side inside the auth config).
- **lucide-react** icons, **embla-carousel-react** carousel, **@noble/hashes** (Gravatar MD5).

Relevant Next 16 config (`next.config.ts`):

```ts
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: { remotePatterns: [{ protocol: "https", hostname: "**" }, { protocol: "http", hostname: "**" }] },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};
```

> Next 16 notes that matter here:
> - `cacheComponents: true` means `fetch` is uncached by default; runtime APIs
>   (`cookies()`, `headers()`, `searchParams`) must sit behind `<Suspense>`.
> - `src/proxy.ts` is the Next 16 name for what used to be `middleware.ts`.
> - `PageProps<'/route'>` / `LayoutProps<'/route'>` are global generated types.

### Server (`studiospace-server`)

- **Express 5.3** (ESM — `"type": "module"`).
- **jose 6.2** for remote JWKS verification (`createRemoteJWKSet`, `jwtVerify`).
- **mongodb 7.9** driver.
- **cors**, **dotenv**.
- Deployed as a single Vercel serverless function via `vercel.json` (`@vercel/node`,
  every route → `index.js`).
- Has a **dual-mode entry**: listens on a port locally, exports the app on Vercel.

---

## 3. High-level architecture

```
                         ┌──────────────────────────────────────────┐
                         │            Browser (React 19)            │
                         │  Navbar / pages / shadcn components      │
                         └───────────────┬──────────────┬───────────┘
                                         │              │
                     Better Auth session │              │ Authorization: Bearer <JWT>
                     cookie + JWT cookie │              │ (authFetch)
                                         ▼              ▼
            ┌────────────────────────────────┐   ┌──────────────────────────────┐
            │   Next.js client (Vercel)      │   │  Express API (Vercel)        │
            │                                │   │  https://studiospace-server… │
            │  /api/auth/[...all]  ← Better  │   │                              │
            │      Auth handler              │   │  authenticate() verifies JWT │
            │  /api/auth/jwt       ← issues  │──▶│  via remote JWKS             │
            │      JWT + httpOnly cookie     │   │                              │
            │  src/proxy.ts        ← guards  │   │  /add-workspace (POST)       │
            │      protected routes          │   │  /workspace(s)  (GET)        │
            └───────────────┬────────────────┘   │  /workspace(s)/:id (GET/DEL) │
                            │                    │  /auth/me (GET)              │
                            │ auth tables        └───────────────┬──────────────┘
                            ▼                                    ▼
                         ┌────────────────────────────────────────────┐
                         │        MongoDB  —  db `studiospace`        │
                         │  user / session / account / verification   │
                         │  workspaces                                │
                         └────────────────────────────────────────────┘
```

Key idea: **Better Auth is the source of truth for identity.** Both apps share the same
secret/session system, but the Express API never talks to Better Auth directly. It only
verifies a **JWT** that Better Auth signs, using Better Auth's published **JWKS** endpoint.

---

## 4. Frontend

### 4.1 Directory layout

```
src/
├── app/
│   ├── layout.tsx                 # root layout: fonts, Navbar, Footer, Toaster, AuthTokenSync
│   ├── page.tsx                   # landing page
│   ├── globals.css                # Tailwind v4 import + theme tokens + marquee keyframes
│   ├── (auth)/                    # route group (no URL segment)
│   │   ├── signin/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── profile/update/page.tsx
│   │   ├── add-workspace/page.tsx
│   │   ├── my-workspace/page.tsx
│   │   ├── my-booking/page.tsx
│   │   └── workspace/
│   │       ├── page.tsx           # grid of all workspaces
│   │       └── [id]/page.tsx      # single workspace detail
│   └── api/auth/
│       ├── [...all]/route.ts      # Better Auth catch-all handler
│       └── jwt/route.ts           # issues / clears the JWT cookie
├── components/
│   ├── navbar.tsx, footer.tsx, logo.tsx
│   ├── banner.tsx, about.tsx, features.tsx, funfacts.tsx, testimonials.tsx
│   ├── workspace.tsx              # carousel + grid + marquee + auto-scroll
│   ├── auth-token-sync.tsx        # keeps token cookie in sync with session
│   └── ui/                        # generated shadcn components
├── hooks/                         # use-mobile, use-highlighted-code
├── lib/
│   ├── auth.ts                    # Better Auth server config + JWT plugin
│   ├── auth-client.ts             # Better Auth React client
│   ├── auth-token.ts              # client token cache + authFetch
│   ├── avatar.ts                  # initials / Gravatar / fallback avatar
│   ├── bookings.ts                # localStorage bookings
│   ├── workspaces.ts              # API URL, types, normalize, fallback seeds
│   ├── utils.ts                   # re-exports `cn` from the `cn` package
│   └── highlighter.tsx            # Shiki wrapper
└── proxy.ts                       # Next 16 middleware: auth gate + x-user-id header
```

### 4.2 Routes

| Route              | Type          | Purpose                                                        |
| ------------------ | ------------- | -------------------------------------------------------------- |
| `/`                | Server        | Landing page (Banner, About, Features, FunFacts, Workspace carousel, Testimonials) |
| `/workspace`       | Server        | Full grid of workspaces (`Workspace variant="grid"`)           |
| `/workspace/[id]`  | Client        | Detail page + Book Now                                         |
| `/signin`          | Client        | Email/password + Google sign-in, honors `?redirect=`          |
| `/signup`          | Client        | Registration                                                    |
| `/profile`         | Client        | Read-only profile card                                          |
| `/profile/update`  | Client        | Edit name + upload avatar                                      |
| `/add-workspace`   | Client        | Create a listing (calls server `POST /add-workspace`)          |
| `/my-workspace`    | Client        | Current user's listings + delete                               |
| `/my-booking`      | Client        | Bookings read from localStorage                                |
| `/api/auth/*`      | Route handler | Better Auth endpoints (`toNextJsHandler`)                     |
| `/api/auth/jwt`    | Route handler | `GET` returns JWT + sets cookie; `DELETE` clears it            |

### 4.3 Root layout and fonts

`src/app/layout.tsx` loads three Google fonts via `next/font/google`:

- **Geist** (sans, `--font-geist-sans`)
- **Geist Mono** (`--font-geist-mono`)
- **Instrument Serif** (italic, `--font-instrument-serif`)

It renders `AuthTokenSync` (invisible), then `Navbar`, the page, `Footer`, and the
`Toaster`. The serif font is exposed in `globals.css` as `--font-serif`, so headings can
mix a sans title with an italic serif line, e.g.:

```tsx
Discover Our Professional
<span className="font-serif font-normal italic">Deskly Meet Space</span>
```

### 4.4 Styling (Tailwind v4)

- `globals.css` starts with `@import "tailwindcss";`, `@import "tw-animate-css";`,
  `@import "shadcn/tailwind.css";`.
- Theme tokens are CSS variables (`:root` / `.dark`) mapped through `@theme inline`.
- The brand accent is the lime `#a4e80c`, used consistently via arbitrary classes
  (`bg-[#a4e80c]`, `text-[#0b0b0b]`), not a config constant.
- A custom marquee animation is defined declaratively:

```css
@theme inline {
  --animate-marquee: marquee 52s linear infinite;
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
}
```

- `src/components/workspace.tsx` uses `animate-marquee` for the scrolling title band.
- `cn` must be imported from the `cn` package (`import { cn } from "cn"`), also
  re-exported by `@/lib/utils`.

### 4.5 The Workspace component (`src/components/workspace.tsx`)

One component powers both home (carousel) and `/workspace` (grid):

```tsx
<Workspace limit={6} />              // home: carousel, 6 items
<Workspace variant="grid" />        // /workspace: full grid
```

Behavior:

- Initial state is `fallbackWorkspaces` (two bundled seeds) so the UI never looks empty.
- On mount it fetches `${WORKSPACES_API}/workspaces` with `cache: "no-store"`.
- It **polls every 5 seconds** and reloads on window `focus`, so newly added listings
  appear without a manual refresh.
- It maps raw API docs through `normalizeWorkspace`.
- Two card layouts: `WorkspaceCard` (carousel, split image/info) and
  `WorkspaceGridCard` (grid, image on top).
- Carousel auto-advances every 3.5s via `useCarousel().api.scrollNext()` and has
  manual prev/next controls.
- A `Marquee` band scrolls the workspace titles; a decorative `Mosaic` renders tiles.

### 4.6 Data layer

**`src/lib/workspaces.ts`**

- `WORKSPACES_API` = `NEXT_PUBLIC_API_URL` or the deployed server fallback URL.
- Types: `Workspace` (normalized, always has `id`) and `ApiWorkspace`
  (`Partial<Workspace>` plus optional `_id` / `id`).
- `normalizeWorkspace(doc, index)` converts Mongo docs (`_id` object) to plain
  `{ id, ownerId, title, square, workplace, price, image, link }` with safe defaults.
- `fallbackWorkspaces` holds two seed items used before the API responds and for the
  detail page's last-resort fallback.

**`src/lib/bookings.ts`** — bookings are **client-only**, stored under the localStorage
key `studiospace.bookings`. Functions: `getBookings(userId)`, `isBooked`,
`addBooking`, `deleteBooking`. Each booking snapshots the workspace fields plus
`userId` and `createdAt`, and is keyed/duplicated-checked by `(userId, workspaceId)`.
No server call is made for bookings.

**`src/lib/avatar.ts`** — `getInitials`, `getGravatarUrl` (MD5 of lowercased email via
`@noble/hashes`), and `getAvatarSrc` (custom image → Gravatar → `/images/default-avatar.svg`).

### 4.7 Navbar (`src/components/navbar.tsx`)

- Client component reading `authClient.useSession()`.
- Links: Home / Workspace always; My Workspace, My Booking, Add Workspace only when a
  session exists.
- Signed in: avatar + name trigger a `HoverCard` with profile links and a Sign out
  button. Sign out calls `authClient.signOut()`, then `clearAuthTokenCookie()`, then
  routes home.
- Signed out: Sign In / Sign Up buttons.

### 4.8 Auth client pieces

**`src/lib/auth-client.ts`** — `createAuthClient({ baseURL: NEXT_PUBLIC_BETTER_AUTH_URL })`
and re-exports `signIn`, `signUp`, `signOut`, `useSession`.

**`src/lib/auth-token.ts`** — the browser-side token manager:

- `getAuthToken(force)` fetches `/api/auth/jwt` (cookies included), **caches for
  5 minutes**, and de-duplicates concurrent calls with a shared `inflight` promise.
- `clearAuthToken()` resets the cache; `clearAuthTokenCookie()` also `DELETE`s the cookie.
- `authFetch(input, init)`:
  1. Gets a token and attaches `Authorization: Bearer <token>`.
  2. Sends `credentials: "include"`.
  3. **On 401, forces a fresh token and retries once.**
- This is what every protected API call uses (`add-workspace`, `my-workspace`,
  detail page).

**`src/components/auth-token-sync.tsx`** — mounted once in the root layout. When a
session exists it warms the token/cookie; when the user signs out it clears the cookie.

**`src/proxy.ts`** (Next 16 middleware) — matches `/profile/*`, `/my-workspace/*`,
`/my-booking/*`, `/add-workspace/*`, `/workspace/:path+`. It calls
`auth.api.getSession({ headers })`; with no session it redirects to
`/signin?redirect=<path>`; otherwise it forwards the request with an `x-user-id` header.

### 4.9 API integration patterns

- **Public read:** plain `fetch(`${WORKSPACES_API}/workspaces`, { cache: "no-store" })`.
- **Protected read/write:** `authFetch(`${WORKSPACES_API}/...`, { ... })`.
- **Detail page fallback chain** (`workspace/[id]/page.tsx`): try authenticated
  `/workspace/:id` → else fetch the public `/workspaces` list and match by normalized id
  → else use bundled `fallbackWorkspaces` → else show "Workspace not found". This is why
  detail pages keep working for public/seed items and across `_id`/`id` shapes.
- **Add workspace** posts `{ title, square, workplace, price, image, link }`; the server
  injects `ownerId` from the JWT and `createdAt`.
- **Delete workspace** sends `DELETE /workspaces/:id` with the id; the server only
  deletes rows owned by the token's `sub`.

### 4.10 Client environment variables

| Variable                    | Used by                    | Purpose                                        |
| --------------------------- | -------------------------- | ---------------------------------------------- |
| `MONGO_URI`                 | `src/lib/auth.ts`          | Mongo connection for Better Auth               |
| `BETTER_AUTH_SECRET`        | `src/lib/auth.ts`          | Signing/encryption secret                      |
| `MAIN_URI` / `BETTER_AUTH_URL` | `src/lib/auth.ts`       | Canonical app URL (issuer/audience/baseURL)    |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | `src/lib/auth-client.ts` | Browser base URL for Better Auth               |
| `NEXT_PUBLIC_API_URL`       | `src/lib/workspaces.ts`    | Express API base URL                           |
| `GOOGLE_CLIENT_ID` / `_SECRET` | `src/lib/auth.ts`       | Optional Google OAuth (disabled if absent)     |

---

## 5. Backend (Express API)

`index.js` is a single ESM file. Sections:

### 5.1 Configuration and CORS

```js
const app = express();
const port = process.env.PORT || 8000;

const allowedOrigins = (process.env.MAIN_URI ?? '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))   // trim + strip trailing slashes
  .filter(Boolean);

const MAIN_URI = allowedOrigins[0];
if (!MAIN_URI) throw new Error('MAIN_URI is not set.');

const JWKS = createRemoteJWKSet(new URL(`${MAIN_URI}/api/auth/jwks`));
const AUTH_COOKIE_NAME = 'studiospace_token';
```

- `express.json()` parses JSON bodies.
- CORS allows any request with no `Origin` (curl/health checks) and any origin in the
  normalized allow-list; `credentials: true` so cookies can flow. Unknown origins are
  rejected by returning `callback(null, false)` (no ACAO header).

### 5.2 Cached Mongo connection

```js
let cachedClient = null;
let cachedDb = null;

async function connectToMongoDB() {
  if (cachedClient && cachedDb) return { client: cachedClient, db: cachedDb };
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  const db = client.db("studiospace");
  cachedClient = client; cachedDb = db;
  return { client, db };
}
```

This cache is important on Vercel: serverless invocations reuse the module, so repeated
requests don't open a new connection each time.

### 5.3 Authentication middleware

```js
async function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, bearer] = header.split(' ');
  const token = scheme === 'Bearer' && bearer ? bearer : readCookie(req, AUTH_COOKIE_NAME);

  if (!token) return res.status(401).json({ message: 'Authentication required' });

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: MAIN_URI,
      audience: MAIN_URI,
    });
    if (!payload.sub) return res.status(401).json({ message: 'Invalid token payload' });
    req.user = { id: payload.sub, email: payload.email, name: payload.name };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}
```

- Accepts **Bearer first**, then falls back to the `studiospace_token` cookie.
- `readCookie` parses `req.headers.cookie` manually (no cookie-parser dependency).
- `jwtVerify` checks the signature against the client's **remote JWKS** and validates
  **issuer** and **audience** (both = canonical app URL). `payload.sub` is the user id.

### 5.4 Routes

| Method | Path                      | Auth | Behavior                                                        |
| ------ | ------------------------- | ---- | --------------------------------------------------------------- |
| POST   | `/add-workspace`          | ✅   | Insert body + `ownerId` (from token) + `createdAt`; 201 with `_id` |
| GET    | `/workspace`              | ❌   | List all (or `?ownerId=` filter), sorted by `_id`               |
| GET    | `/workspaces`             | ❌   | Same handler as above                                           |
| GET    | `/workspace/:id`          | ✅   | Fetch one: try ObjectId → string `_id` → string `id`            |
| GET    | `/workspaces/:id`         | ✅   | Alias                                                           |
| DELETE | `/workspace/:id`          | ✅   | Delete only if owned by `req.user.id`                           |
| DELETE | `/workspaces/:id`         | ✅   | Alias                                                           |
| GET    | `/auth/me`                | ✅   | Echo decoded `{ user }`                                         |
| GET    | `/`                       | ❌   | Health text: "Hello World! API is running."                     |

Notable robustness in `getWorkspace` and `deleteWorkspace`:

- IDs may arrive as a Mongo `ObjectId` string, a plain string `_id`, or a custom `id`
  field (seed data). Both handlers try all valid shapes.
- `deleteWorkspace` builds filters always scoped by `ownerId: req.user.id`, so a user
  can only delete their own listing.

### 5.5 Serverless vs local

```js
if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`API listening on port ${port}`));
}

export default app;
```

On Vercel, `VERCEL` is set, so the module only exports the handler (no `listen`). The
`vercel.json` build routes every path to `index.js`. Locally, `npm run dev` (nodemon)
starts a listening server.

### 5.6 Server environment variables

| Variable     | Purpose                                                         |
| ------------ | --------------------------------------------------------------- |
| `MAIN_URI`   | Client origin(s), comma-separated; first is the JWT issuer/JWKS host. Normalized (trim + trailing slashes removed). |
| `MONGO_URI`  | MongoDB connection string                                       |
| `PORT`       | Local listen port (default 8000)                                |

---

## 6. Authentication flow (end to end)

**Sign up / sign in (email & password):**

1. Browser calls `authClient.signUp.email` / `authClient.signIn.email`.
2. Request hits the Next route handler `src/app/api/auth/[...all]/route.ts`, which is
   `toNextJsHandler(auth)` → Better Auth.
3. Better Auth stores/validates the user in Mongo and sets its **session cookie**.
4. The page then calls `getAuthToken(true)`, which `GET`s `/api/auth/jwt`.

**JWT issuance (`src/app/api/auth/jwt/route.ts`):**

1. `auth.api.getSession({ headers })` confirms the session; 401 if none.
2. `auth.api.getToken({ headers })` mints a JWT signed by Better Auth.
3. `GET` returns `{ token }` **and** sets the httpOnly `studiospace_token` cookie. Cookie
   options: `httpOnly`, `sameSite: "lax"` in dev / `"none"` in prod (prod also
   `secure`), `path: "/"`, `maxAge` = token's remaining lifetime.
4. `DELETE` expires that cookie.

**Token contents:** the `jwt()` plugin in `src/lib/auth.ts` uses a custom
`definePayload`:

```ts
jwt({
  jwt: {
    issuer: appUrl,
    audience: appUrl,
    definePayload: ({ user }) => ({ email: user.email, name: user.name }),
  },
})
```

The standard claims include `sub` (user id). The payload deliberately contains **only
email and name** — not the whole user document (see the 494 bug below).

**Protected API calls:**

1. `authFetch` calls `getAuthToken()` (5-minute cache) and adds
   `Authorization: Bearer <jwt>`.
2. Express `authenticate` verifies the JWT against `${MAIN_URI}/api/auth/jwks` with the
   `jose` remote JWKS, checking issuer/audience.
3. On success, `req.user = { id: payload.sub, ... }`; the route runs.
4. On 401 (expired token), `authFetch` fetches a new token and retries **once**.

**Why JWKS?** The server never shares the Better Auth secret and never calls the client
app. It only trusts asymmetric public keys fetched from the client's JWKS endpoint,
which is the standard, decoupled way to verify tokens from an auth provider.

---

## 7. Data models

**Better Auth collections** (created/managed by Better Auth in `studiospace`):
`user`, `session`, `account`, `verification`.

**`workspaces` collection** — documents shaped like:

```json
{
  "_id": "ObjectId(...)",
  "ownerId": "<user.id from JWT sub>",
  "title": "Conference Hall",
  "square": "45 m",
  "workplace": "2",
  "price": "120",
  "image": "https://...",
  "link": "/workspaces/...",
  "createdAt": "2026-01-01T00:00:00.000Z"
}
```

**Bookings** — not in Mongo. Per-user array in browser localStorage at
`studiospace.bookings`, each `{ id, userId, workspaceId, title, square, workplace,
price, image, link, createdAt }`.

---

## 8. Bugs fixed and the lessons from them

### 8.1 Production `494 REQUEST_HEADER_TOO_LARGE` on add-workspace

- **Symptom:** adding a workspace failed in production; Vercel returned HTTP 494 before
  the request reached the app.
- **Root cause:** the profile avatar is stored as a base64 data URL in `user.image`
  (~37.6 KB for the affected account). Better Auth's default JWT embedded the **entire
  user object**, so the `Authorization: Bearer <jwt>` header exceeded the ~32 KB header
  limit.
- **Fix:** trim the JWT payload with `definePayload: ({ user }) => ({ email, name })`
  in `src/lib/auth.ts`. Token dropped to ~432 bytes even with a 40 KB avatar. User id is
  still available via `sub`.
- **Lesson:** never put large/unbounded data (images, blobs) in a token; tokens travel in
  every request header. Keep them small and put only stable identifiers/claims inside.

### 8.2 Production CORS failures

- **Symptom:** browser requests from the deployed client were blocked despite CORS.
- **Root cause:** the server's `MAIN_URI` env var had a **trailing slash**, so the
  origin allow-list string didn't exactly match the browser's `Origin` header (which
  has no trailing slash).
- **Fix:** normalize origins in `index.js` — split comma lists, `trim()`, strip trailing
  slashes, filter empties — then compare. Also `credentials: true` for cookies.
- **Lesson:** `Origin` comparisons are exact strings; normalize both sides.

### 8.3 Workspace detail page failing in production

- **Symptom:** the detail page couldn't load for some items.
- **Root cause:** the authenticated `/workspace/:id` endpoint could miss or reject
  (auth shape, `_id` vs `id`), and there was no fallback.
- **Fix:** multi-tier lookup on both sides:
  - Server tries ObjectId → string `_id` → string `id`.
  - Client falls back to the public `/workspaces` list matched by normalized id, then to
    bundled seeds, then a "not found" state.
- **Lesson:** design for ID-shape ambiguity between Mongo `_id`, custom `id`, and seed
  data; make reads degrade gracefully.

### 8.4 Delete workspace failing / unsafe

- **Fix:** `deleteWorkspace` tries ObjectId/string `_id`/`id`, **always** scoped to
  `ownerId: req.user.id`, and reports 404 if nothing matched. This both fixed lookups
  and prevents deleting other users' listings.
- **Lesson:** authorization must be part of the delete filter, not a separate check.

### 8.5 Token/expiry handling

- Added the 5-minute token cache, in-flight de-duplication, the httpOnly JWT cookie,
  and a **single retry on 401** with a freshly minted token. This keeps the UI smooth and
  handles expiry without forcing re-login.

---

## 9. Local development

### Client

```bash
cd studiospace-client
npm install
# create .env (see variables below)
npm run dev          # Turbopack dev server at http://localhost:3000
```

Minimal client `.env`:

```env
MONGO_URI=mongodb+srv://...
BETTER_AUTH_SECRET=some-long-random-string
BETTER_AUTH_URL=http://localhost:3000
MAIN_URI=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Google OAuth is optional (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`).

### Server

```bash
cd studiospace-server
npm install
npm run dev          # nodemon index.js, listens on PORT (default 8000)
```

Minimal server `.env`:

```env
MAIN_URI=http://localhost:3000
MONGO_URI=mongodb+srv://...
PORT=8000
```

Both apps must point at the **same** MongoDB database (`studiospace`) so auth tables and
workspace data line up.

---

## 10. Deployment

- Deployments happen by **pushing to GitHub `main`** (`walid-1221/studiospace` and
  `walid-1221/studiospace-server`); Vercel builds on push. No Vercel CLI is required.
- **Client** is a normal Next.js Vercel project.
- **Server** uses `vercel.json` (`@vercel/node`, catch-all to `index.js`) and relies on
  the `export default app` + conditional `app.listen`.
- Set environment variables in each Vercel project. Server `MAIN_URI` must be the
  deployed client origin (no trailing slash). Client `NEXT_PUBLIC_API_URL` must be the
  deployed server origin.
- After changing env vars, redeploy so the serverless function picks them up.

---

## 11. Verification commands

```bash
# Client
npx next typegen          # regenerate route types (PageProps/LayoutProps)
npx tsc --noEmit          # typecheck (no dedicated script exists)
npm run lint              # ESLint
npm run build             # production build

# Server
node --check index.js     # syntax check
```

Known pre-existing lint baseline: `npm run lint` fails on
`react-hooks/set-state-in-effect` in `src/components/ui/carousel.tsx` and
`src/hooks/use-mobile.ts` (generated files). Confirm whether a failure predates your
change before "fixing" it.

---

## 12. Key concepts worth studying (viva prep)

1. **Separation of auth and resource servers.** The client authenticates; the API only
   verifies JWTs via JWKS. Explain why this is better than sharing secrets or hitting the
   auth server per request.
2. **JWT structure and size.** Header/payload/signature; why `sub` matters; why payload
   size is constrained by HTTP header limits (the 494 bug).
3. **JWKS / asymmetric verification.** Public keys vs shared secrets; issuer/audience
   validation to prevent token reuse from other apps.
4. **Next.js App Router.** Route groups `(auth)`, dynamic segment `[id]`, server vs
   client components, `Suspense` around `useSearchParams`, `proxy.ts` as middleware.
5. **Next 16 cache semantics.** `cacheComponents`, uncached-by-default `fetch`,
   `cache: "no-store"` for live data, polling + focus refetch for freshness.
6. **Serverless Mongo connection caching.** Why module-scoped `cachedClient`/`cachedDb`
   avoids connection storms.
7. **CORS.** Exact `Origin` matching, preflight, `credentials: true`, normalizing
   trailing slashes.
8. **Tailwind v4 + shadcn base-nova.** CSS-first theme config, no `tailwind.config`,
   `@theme inline`, `@base-ui/react` instead of Radix, `cn` from the `cn` package.
9. **Client-side persistence trade-offs.** Bookings in localStorage are simple and
   offline-friendly but not synced across devices and tied to a browser.
10. **Graceful degradation.** Seed fallback data, multi-tier detail lookup, normalized
    API shapes, retry-on-401.

---

## 13. Commit history (highlights)

Client:

- `f0da992` keep large avatar out of jwt payload
- `35a2666` retry auth request with a fresh jwt on 401
- `5b2b7d4` fix workspace detail loading and cookie-based jwt auth

Server:

- `c5aaf43` normalize MAIN_URI origins so cors matches client origin
- `caeed30` support cookie auth and robust workspace id lookup
