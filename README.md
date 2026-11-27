# Next Template

A Next.js App Router starter that demonstrates a backend-ready application without requiring a separate backend. Data-driven pages request the local API Route Handlers. Each handler tries the configured backend first and uses a JSON fixture only when that connection fails. Backend HTTP errors are returned to the caller and do not silently become fixture data.

## Requirements

- Node.js 20.9 or newer
- npm (included with Node.js)

## Start this project

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run dev       # Start the local development server
npm run build     # Create a production build
npm run start     # Serve the production build (run build first)
npm run lint      # Check code style and common mistakes
```

## Create a new project

Create a fresh app with the current Next.js App Router and JavaScript:

```bash
npx create-next-app@latest my-app --js --tailwind --eslint --app --src-dir=false --import-alias "@/*"
cd my-app
npm run dev
```

The interactive setup also works:

```bash
npx create-next-app@latest
```

Choose App Router, JavaScript or TypeScript, Tailwind CSS, and the import alias you prefer.

## Add files and routes

App Router URLs come from folders under `app/`. Use PowerShell, macOS, or Linux shell commands as appropriate.

```bash
# Add a route at /reports
mkdir app/reports
New-Item app/reports/page.jsx -ItemType File

# Add a dynamic route at /reports/123
mkdir app/reports/"[id]"
New-Item app/reports/"[id]"/page.jsx -ItemType File

# Add an API endpoint at /api/reports
mkdir app/api/reports
New-Item app/api/reports/route.js -ItemType File

# Shared UI and server-only helpers
New-Item components/ReportCard.jsx -ItemType File
New-Item lib/report-data.js -ItemType File

# Fixture data and static assets
New-Item data/reports.json -ItemType File
New-Item public/report-placeholder.svg -ItemType File
```

Common route files:

- `app/layout.tsx` — shared HTML layout and metadata
- `app/page.jsx` — `/`
- `app/reports/page.jsx` — `/reports`
- `app/reports/[id]/page.jsx` — `/reports/:id`
- `app/api/reports/route.js` — API methods such as `GET` and `POST`
- `components/` — reusable UI components
- `lib/` — server-side data access and shared helpers
- `data/` — local JSON fallback fixtures
- `public/` — static files available from `/`

## Data and fallback pattern

Demo data is stored in `data/*.json`. The `lib/data.js` helper reads and writes these fixtures on the server. Pages request `/api/...`; each handler first calls the configured backend and enters its `catch` fallback only when the request cannot connect. Fixture files are never imported by pages or sent in the client bundle.

Examples included:

- `GET /api/posts` and `GET /api/posts/:id`
- `GET /api/products` and `GET /api/products/:id`
- `GET` and `PUT /api/profile`
- `GET` and `PUT /api/settings`
- `GET`, `POST`, `PATCH`, and `DELETE /api/v1/gaja-dealers`
- `GET /api/chat` and `GET /api/myapp-posts`

When no backend URL is configured, the demo login accepts username `demo` and password `demo1234`. Set `BACKEND_API_URL` in `.env.local` to proxy login and the backend-check pages to a real backend:

```bash
# .env.local
BACKEND_API_URL=http://localhost:8000
```

The fixture writes are suitable for a single-process local template demo. For deployment or multiple application instances, replace the fixture repository calls with a database or configured backend service; local filesystem writes are not durable shared storage on many serverless hosts.

## Server-Sent Events example

Visit `/events` to see a live stream from `GET /api/events`. The route returns `text/event-stream` and sends a named `update` event every two seconds. The client opens it using the browser's built-in `EventSource` API and closes the connection when the component unmounts.

To connect a real event source, replace the interval in `app/api/events/route.js` with your message broker or backend stream and keep the SSE response format. SSE is one-way (server to browser); use regular API requests for commands sent by the browser.

## Next.js practices used here

- Prefer Server Components for pages that only render data; add `'use client'` only where browser state or APIs are needed.
- Keep secrets and backend calls in Route Handlers or server-only modules.
- Use `next/link` for internal navigation and semantic form controls.
- Validate request bodies in production handlers and return appropriate HTTP status codes.
- Use loading and error states for client-side requests, and keep data access behind a replaceable server boundary.

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
