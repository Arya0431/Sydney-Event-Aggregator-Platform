# Sydney Event Aggregator Platform

Production-ready MERN stack application to aggregate Sydney events from multiple sources, collect leads, and manage event import workflows through an authenticated admin dashboard.

## Project Structure

```
Sydney Event Aggregator Platform/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── cron/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── services/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── client/
    ├── src/
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

## Features

- Event scraping from 2 Sydney sources using `axios` + `cheerio`
- Event sync logic with statuses: `new`, `updated`, `inactive`, `imported`
- Automatic scraper cron job every 6 hours using `node-cron`
- Google OAuth authentication endpoint for dashboard access
- Lead capture modal before ticket redirection
- Protected dashboard with table view, preview panel, filters, and import action
- Import metadata tracking (`importedAt`, `importedBy`, `importNotes`)

## Backend Setup (`/server`)

1. Install dependencies:

```bash
cd server
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Update `.env` values.

4. Run backend in development:

```bash
npm run dev
```

5. Run backend in production mode:

```bash
npm start
```

## Frontend Setup (`/client`)

1. Install dependencies:

```bash
cd client
npm install
```

2. Create `.env` file in `/client` with:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

3. Start frontend:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Environment Variables

### Server (`/server/.env`)

- `PORT`: Backend port (default `5000`)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret used to sign JWT tokens
- `GOOGLE_CLIENT_ID`: Google OAuth client ID used for token verification
- `CLIENT_URL`: Allowed frontend origin for CORS
- `SCRAPER_USER_AGENT`: Optional custom user-agent string for scraping requests

### Client (`/client/.env`)

- `VITE_API_BASE_URL`: Backend API base URL
- `VITE_GOOGLE_CLIENT_ID`: Google OAuth client ID for frontend login button

## API Endpoints

- `GET /api/events`
- `GET /api/events/:id`
- `POST /api/events/import/:id` (protected)
- `POST /api/leads`
- `POST /api/auth/google`

## Event Sync Rules

When scraper runs:

- If `originalUrl` not found in DB: create event with `status = "new"`
- If event exists and content changed: update event and set `status = "updated"` (except already imported)
- If event no longer appears in latest scrape: set `status = "inactive"`

Cron schedule:

- Every 6 hours (`0 */6 * * *`)

## Seed Script (Fallback Sample Data)

Use sample seed data if scraper sources are unavailable or for local demos.

```bash
cd server
npm run seed
```

This inserts sample Sydney events and resets previously seeded records (`sourceName = "Seed Data"`).

## Deployment Notes

### Backend Deployment

- Deploy `/server` to a Node.js host (Render, Railway, Fly.io, AWS, etc.)
- Set all required environment variables on the host
- Ensure MongoDB is reachable from the deployed backend
- Set `CLIENT_URL` to deployed frontend URL
- Use `npm start` as start command

### Frontend Deployment

- Deploy `/client` to static hosting (Vercel, Netlify, Cloudflare Pages)
- Set `VITE_API_BASE_URL` to deployed backend API URL
- Set `VITE_GOOGLE_CLIENT_ID` to your OAuth client ID
- Use `npm run build` for build command and publish `dist/`

### Google OAuth Configuration

- Add both local and production origins in Google Cloud OAuth client settings
- Local example origin: `http://localhost:5173`
- Production origin: your deployed frontend domain

## Production Checklist

- Use strong values for `JWT_SECRET`
- Restrict CORS `CLIENT_URL` to trusted domains
- Enable HTTPS in production
- Add structured logging/monitoring for scraper and API errors
- Configure process manager or platform health checks
