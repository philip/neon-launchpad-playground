# Neon Launchpad CLI Basic Example

This example demonstrates basic Neon Launchpad integration using only the CLI tool - no frameworks required.

## Features

- ✅ Pure Node.js - no frontend framework
- ✅ Multiple package.json scripts for different scenarios
- ✅ Database seeding with todos table
- ✅ Connection testing script
- ✅ Data querying example

## Prerequisites

- Node.js 18.0 or higher
- npm (or yarn, pnpm, bun)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

**Recommended: Setup with seeding (one command)**
```bash
npm run setup-db:seed
```

This will:
- Create a new Neon database
- Write connection strings to `.env`
- Execute `init.sql` to create todos table with sample data

**Other options:**
```bash
npm run setup-db        # Interactive setup (prompts for confirmation)
npm run setup-db:auto   # Automatic setup (no prompts, no seeding)
```

### 3. Test Connection

```bash
npm run test:connection
```

Expected output:
```
🔌 Connecting to database...
✅ Connected successfully!

📊 Testing query: SELECT version()
✅ Query successful!
   PostgreSQL version: PostgreSQL 17.x

📊 Testing query: SELECT NOW()
✅ Query successful!
   Current time: 2025-10-28T...

📊 Checking for seeded tables...
✅ Found tables:
   - todos

✨ All connection tests passed!
```

### 4. Query Data

```bash
npm run query:users
```

This will display all todos with statistics.

### 5. Claim Your Database (Optional)

To persist your database beyond 72 hours:

```bash
npx get-db claim
```

This opens the claim URL in your browser. Sign in to your Neon account and claim the database.

## Available Scripts

```bash
# Setup database (interactive)
npm run setup-db

# Setup database with seeding
npm run setup-db:seed

# Setup database (skip prompts)
npm run setup-db:auto

# Reset - delete .env to start fresh
npm run reset

# Test database connection
npm run test:connection

# Query and display todos
npm run query:users
```

**💡 Tips:**
- **Start over with a fresh database:** `npm run reset && npm run setup-db:seed`
- **Claim your database:** `npx get-db claim` (keeps it beyond 72 hours)
- **Check expiration:** Look in `.env` comments for expiration date

## Environment Variables

After running setup, check your `.env` file:

```bash
# Claimable DB expires at: [date]
# Claim it now to your account: [URL]
DATABASE_URL=postgresql://...
DATABASE_URL_POOLER=postgresql://...
PUBLIC_NEON_LAUNCHPAD_CLAIM_URL=https://neon.new/database/...
```

**Important:** `.env` is gitignored and should never be committed!

## Manual Testing with psql

```bash
# Option 1: Export the variable first
export $(grep "^DATABASE_URL=" .env | xargs)
psql $DATABASE_URL

# Option 2: Use connection string directly
psql $(grep "^DATABASE_URL=" .env | cut -d'=' -f2)

# Once connected:
SELECT * FROM todos;

# Check table structure
\d todos

# Exit
\q
```

## Manual Testing with Node.js

```bash
# Quick connection test
node -e "import('pg').then(pg => { const client = new pg.Client(process.env.DATABASE_URL); client.connect().then(() => { console.log('✅ Connected'); client.end(); }); });"
```

## Database Schema

The `init.sql` creates:

**todos table:**
- `id` - Serial primary key
- `title` - Todo title (required)
- `description` - Optional description
- `completed` - Boolean status
- `priority` - high/medium/low
- `created_at` - Timestamp
- `updated_at` - Auto-updated timestamp

## Verification Checklist

- [ ] `.env` file exists in project root
- [ ] Contains `DATABASE_URL`
- [ ] Contains `DATABASE_URL_POOLER`
- [ ] Contains `PUBLIC_NEON_LAUNCHPAD_CLAIM_URL`
- [ ] `npm run test:connection` passes
- [ ] `npm run query:users` shows todos
- [ ] Can connect with psql: `psql $DATABASE_URL`

## Claiming Your Database

⏰ **Important:** Databases expire after 72 hours unless claimed!

```bash
npm run db:claim
# or
npx get-db claim
```

This opens the claim URL in your browser. Sign in to your Neon account (or create one) and claim the database.

## Troubleshooting

### No .env file created

**Issue:** Ran setup-db but no `.env` file

**Solution:**
- Check write permissions in directory
- Try with full path: `npx get-db --env $(pwd)/.env`
- Check for error messages in output

### Connection failed

**Issue:** test-connection.js fails

**Solution:**
- Verify `.env` exists and contains `DATABASE_URL`
- Check internet connection
- Ensure firewall allows port 5432
- Try pooler connection: edit script to use `DATABASE_URL_POOLER`

### No tables found

**Issue:** Tables not created after seeding

**Solution:**
- Verify `init.sql` exists
- Check SQL syntax in `init.sql`
- Run manually: `psql $DATABASE_URL -f ./init.sql`
- Check for errors in seed output

## Project Structure

```
example-cli-basic/
├── test-connection.js    # Connection testing script
├── query-users.js        # Data querying example
├── init.sql              # Database seed script
├── package.json          # Dependencies and scripts
├── .gitignore            # Git ignore (includes .env)
└── README.md             # This file
```

## Next Steps

- **Add More Scripts:** Create insert, update, delete scripts
- **Build an API:** Add Express.js for REST API
- **Add TypeScript:** Convert to TypeScript for type safety
- **Explore Neon Features:** Try branching and connection pooling
- **Claim Database:** Persist beyond 72 hours

## Resources

- [Neon Launchpad Docs](https://neon.com/docs/reference/neon-launchpad)
- [Node.js pg Driver Docs](https://node-postgres.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Integration Guide](../LAUNCHPAD_INTEGRATION_GUIDE.md)

