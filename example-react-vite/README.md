# Neon Launchpad + React + Vite Example

This is a complete example demonstrating Neon Launchpad integration with React and Vite using the `vite-plugin-db` plugin.

## Features

- ✅ Automatic database provisioning via Vite plugin
- ✅ Database seeding with sample data (todos table)
- ✅ Visual demo of database configuration
- ✅ Example SQL seed script

## Prerequisites

- Node.js 18.0 or higher
- npm, yarn, pnpm, or bun

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The Vite plugin will automatically:
- Create a new Neon database (if `DATABASE_URL` doesn't exist in `.env.local`)
- Write connection strings to `.env.local`
- Execute the `init.sql` seed script
- Make the claim URL available as `VITE_NEON_LAUNCHPAD_CLAIM_URL`

### 3. View the App

Open your browser to the URL shown in the terminal (usually `http://localhost:5173`)

## Available Scripts

```bash
# Start dev server (auto-provisions database on first run)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Manually create database via CLI
npm run setup-db

# Create database with seeding
npm run setup-db:seed

# Reset - delete .env.local to start fresh
npm run reset
```

**💡 Tip:** To try the example again with a fresh database:
```bash
npm run reset && npm run dev
```

## How It Works

### 1. Vite Plugin Configuration

The `vite.config.js` file includes the `postgres` plugin:

```javascript
import { postgres } from 'vite-plugin-db';

export default defineConfig({
  plugins: [
    postgres({
      env: '.env.local',
      envKey: 'DATABASE_URL',
      envPrefix: 'VITE_',
      referrer: 'npm:neon-launchpad-example-react-vite',
      seed: {
        type: 'sql-script',
        path: './init.sql',
      },
    }),
    react(),
  ],
});
```

**Configuration options:**
- `env` - Path to the .env file (default: `.env`)
- `envKey` - Environment variable name for the database URL
- `envPrefix` - Prefix for client-accessible variables (use `VITE_` for Vite)
- `referrer` - Track usage source (optional, helps Neon understand where usage comes from)
- `seed` - Optional seeding configuration with SQL script

### 2. Database Seeding

The `init.sql` file creates:
- `users` table with 4 sample users
- `posts` table with 3 sample posts
- Foreign key relationship between posts and users

### 3. Environment Variables

After running `npm run dev`, check `.env.local`:

```bash
# Claimable DB expires at: [date]
# Claim it now to your account: [claim URL]
DATABASE_URL=postgresql://...
DATABASE_URL_POOLER=postgresql://...
VITE_NEON_LAUNCHPAD_CLAIM_URL=https://neon.new/database/...
```

**Note:** `.env.local` is gitignored and should never be committed!

## Testing the Database

### Option 1: Using psql

```bash
# Export the DATABASE_URL variable from .env.local
export $(grep "^DATABASE_URL=" .env.local | xargs)

# Connect to database
psql $DATABASE_URL

# Or use directly without exporting:
psql $(grep "^DATABASE_URL=" .env.local | cut -d'=' -f2)

# Query the seeded data
SELECT * FROM todos;
```

### Option 2: Using Node.js

```bash
node -e "const { Client } = require('pg'); const client = new Client(process.env.DATABASE_URL); client.connect().then(() => client.query('SELECT * FROM users')).then(res => { console.log(res.rows); client.end(); });"
```

## Verification Checklist

After running `npm run dev`:

- [ ] `.env.local` file exists
- [ ] Contains `DATABASE_URL`
- [ ] Contains `DATABASE_URL_POOLER`
- [ ] Contains `VITE_NEON_LAUNCHPAD_CLAIM_URL`
- [ ] App shows "✓ Database configured via Vite plugin"
- [ ] Claim URL link is visible in the app
- [ ] Can connect with psql: `export $(grep DATABASE_URL .env.local | xargs) && psql $DATABASE_URL -c "SELECT version();"`
- [ ] Tables exist: `psql $DATABASE_URL -c "\dt"`
- [ ] Seeded data exists: `psql $DATABASE_URL -c "SELECT * FROM todos;"`

## Claiming Your Database

Databases expire after 72 hours unless claimed. To persist your database:

**Using the CLI:**
```bash
npm run db:claim
```

**Or click the link in the app:**
1. Click the "Claim this database" link in the app
2. Sign in to your Neon account (or create one)
3. Follow the prompts to claim the database

## Troubleshooting

### Database not created

**Issue:** Running `npm run dev` but no `.env.local` file appears

**Solution:**
- Ensure `DATABASE_URL` doesn't already exist in `.env.local`
- Delete `.env.local` and restart dev server
- Check console for error messages

### Seed file errors

**Issue:** Error executing seed script

**Solution:**
- Verify `init.sql` exists in project root
- Check SQL syntax in `init.sql`
- Try running manually: `export $(grep DATABASE_URL .env.local | xargs) && psql $DATABASE_URL -f ./init.sql`

### Can't connect to database

**Issue:** `psql` or Node.js can't connect

**Solution:**
- Check internet connection
- Verify firewall allows outbound port 5432
- Confirm connection string format in `.env.local`
- Try the pooler connection: `export $(grep DATABASE_URL_POOLER .env.local | xargs) && psql $DATABASE_URL_POOLER`

## Project Structure

```
example-react-vite/
├── src/
│   ├── App.jsx           # Main demo component
│   ├── App.css           # Component styles
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── init.sql              # Database seed script
├── vite.config.js        # Vite + postgres plugin config
├── package.json          # Dependencies and scripts
├── index.html            # HTML entry point
├── .gitignore            # Git ignore (includes .env.local)
└── README.md             # This file
```

## Next Steps

- **Add a Backend API:** Connect a Node.js/Express server to query the database
- **Explore Neon Features:** Try branching, connection pooling, and autoscaling
- **Claim Your Database:** Persist beyond 72 hours by claiming to your account
- **Read the Docs:** [Neon Launchpad Documentation](https://neon.com/docs/reference/neon-launchpad)

## Resources

- [Neon Launchpad Docs](https://neon.com/docs/reference/neon-launchpad)
- [vite-plugin-db on GitHub](https://github.com/neondatabase/neondb-cli/tree/main/packages/vite-plugin-postgres)
- [Neon Documentation](https://neon.com/docs)
- [Integration Guide](../LAUNCHPAD_INTEGRATION_GUIDE.md)

