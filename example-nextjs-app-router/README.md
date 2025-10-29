# Neon Launchpad + Next.js App Router Example

This example demonstrates Neon Launchpad integration with Next.js using the App Router and React Server Components.

## Features

- ✅ Next.js 15 with App Router
- ✅ Automatic database provisioning via `predev` script
- ✅ React Server Components for data fetching
- ✅ API Route for testing
- ✅ TypeScript support
- ✅ Database seeding with todos schema

## Prerequisites

- Node.js 18.0 or higher
- npm (or yarn, pnpm, bun)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The `predev` script automatically runs `npx get-db` before starting the dev server. This will:
- Create a new Neon database (if `DATABASE_URL` doesn't exist)
- Write connection strings to `.env`
- Use `NEXT_PUBLIC_` prefix for client-accessible variables

### 3. View the App

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Seed the Database (Optional)

```bash
npm run setup-db:seed
```

This creates a blog schema with authors and posts tables.

## Available Scripts

```bash
# Start dev server (auto-provisions database first)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Manually create database
npm run setup-db

# Create database with seeding
npm run setup-db:seed

# Reset - delete .env to start fresh
npm run reset
```

**💡 Tip:** To try again with a fresh database:
```bash
npm run reset && npm run dev
```

## How It Works

### 1. Automatic Provisioning

The `package.json` includes a `predev` script:

```json
{
  "scripts": {
    "predev": "npx get-db --yes --prefix NEXT_PUBLIC_",
    "dev": "next dev"
  }
}
```

This runs before `npm run dev` and provisions the database automatically.

### 2. Server Components

The home page (`app/page.tsx`) uses Server Components to query the database directly:

```typescript
async function getPosts() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  // Query database
}
```

No client-side JavaScript needed for data fetching!

### 3. API Routes

The API route (`app/api/test/route.ts`) provides a REST endpoint for testing:

```
GET /api/test
```

### 4. Environment Variables

After running `npm run dev`, check `.env`:

```bash
# Claimable DB expires at: [date]
# Claim it now to your account: [URL]
DATABASE_URL=postgresql://...
DATABASE_URL_POOLER=postgresql://...
NEXT_PUBLIC_NEON_LAUNCHPAD_CLAIM_URL=https://neon.new/database/...
```

**Server-side only:** `DATABASE_URL`, `DATABASE_URL_POOLER`  
**Client-side accessible:** `NEXT_PUBLIC_NEON_LAUNCHPAD_CLAIM_URL`

## Testing the Integration

### Test API Route

Visit [http://localhost:3000/api/test](http://localhost:3000/api/test)

Expected response:
```json
{
  "success": true,
  "message": "Database connection successful",
  "data": {
    "postgres_version": "PostgreSQL 17.x",
    "posts_count": 4,
    "authors_count": 2,
    "timestamp": "2025-10-28T..."
  }
}
```

### Test with psql

```bash
# Export the DATABASE_URL variable
export $(grep "^DATABASE_URL=" .env | xargs)

# Connect to database
psql $DATABASE_URL

# Or use directly without exporting:
psql $(grep "^DATABASE_URL=" .env | cut -d'=' -f2)

# Query todos
SELECT title, completed, priority FROM todos;
```

### Test with curl

```bash
curl http://localhost:3000/api/test
```

## Database Schema

The `init.sql` creates:

**authors table:**
- id, name, email, bio, created_at

**posts table:**
- id, author_id (FK), title, slug, content, published, view_count, created_at, updated_at

## Verification Checklist

- [ ] `.env` file exists with connection strings
- [ ] Home page loads and shows database status
- [ ] Seeded posts display on home page (if seeded)
- [ ] API route returns success: `/api/test`
- [ ] Can connect with psql
- [ ] Claim URL link works

## Claiming Your Database

Databases expire after 72 hours unless claimed.

**Using the CLI:**
```bash
npm run db:claim
# or
npx get-db claim
```

**Or using the app:**
1. Click "Claim this database" link on home page
2. Sign in to Neon account
3. Follow prompts to claim

## Troubleshooting

### Database not provisioned

**Issue:** No `.env` file after running `npm run dev`

**Solution:**
- Stop the dev server
- Delete `.env` if it exists
- Run `npm run dev` again
- Check console for error messages

### Type errors

**Issue:** TypeScript errors about `process.env`

**Solution:**
- Restart TypeScript server in your editor
- Or restart the dev server

### Connection failed

**Issue:** Server Components can't connect to database

**Solution:**
- Verify `.env` exists and contains `DATABASE_URL`
- Check the connection string format
- Try the pooler: Change to `DATABASE_URL_POOLER`
- Check server logs for specific errors

## Project Structure

```
example-nextjs-app-router/
├── app/
│   ├── api/
│   │   └── test/
│   │       └── route.ts       # API route for testing
│   ├── page.tsx               # Home page (Server Component)
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── init.sql                   # Database seed script
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript config
├── next.config.js             # Next.js config
├── .gitignore                 # Git ignore (includes .env)
└── README.md                  # This file
```

## Next Steps

- **Add More Pages:** Create dynamic routes for individual posts
- **Add Mutations:** Implement create/update/delete operations
- **Add Auth:** Integrate authentication with Neon Auth
- **Deploy:** Deploy to Vercel with Neon integration
- **Explore Neon Features:** Try database branching for preview deployments

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Neon Launchpad Docs](https://neon.com/docs/reference/neon-launchpad)
- [React Server Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)
- [Integration Guide](../LAUNCHPAD_INTEGRATION_GUIDE.md)

