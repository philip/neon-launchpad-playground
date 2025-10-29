# Neon Launchpad Integration Guide

Neon Launchpad enables instant provisioning of Postgres databases without configuration or account creation. This guide covers the core integration methods for adding Neon Launchpad to your development workflow.

**Official Documentation:** [neon.com/docs/reference/neon-launchpad](https://neon.com/docs/reference/neon-launchpad)

## Quick Navigation

- [CLI Integration](#cli-integration)
- [Vite Plugin Integration](#vite-plugin-integration)
- [Framework Examples](#framework-examples)
- [Working Examples](#working-examples)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)
- [Quick Reference](#quick-reference)

---

## CLI Integration

### Basic Usage

Execute the `get-db` command with your preferred package manager:

```bash
npx get-db
```

### CLI Options

| Option              | Alias | Description                           | Default                       |
| ------------------- | ----- | ------------------------------------- | ----------------------------- |
| `--yes`             | `-y`  | Skip prompts and use defaults         | -                             |
| `--env <path>`      | `-e`  | Path to the .env file                 | `./.env`                      |
| `--key <string>`    | `-k`  | Env var for connection string         | `DATABASE_URL`                |
| `--prefix <string>` | `-p`  | Prefix for generated public vars      | `PUBLIC_`                     |
| `--seed <path>`     | `-s`  | Path to SQL file to seed the database | -                             |
| `--help`            | `-h`  | Show help message                     | -                             |

### Expected Output

When you run `npx get-db`, the following will be written to your `.env` file:

```bash
# Claimable DB expires at: Sun, 05 Oct 2025 23:11:33 GMT
# Claim it now to your account: https://neon.new/database/aefc1112-0419-323a-97d4-05254da94551
DATABASE_URL=postgresql://neondb_owner:npg_4zqVsO2sJeUS@ep-tiny-scene-bgmszqe1.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require
DATABASE_URL_POOLER=postgresql://neondb_owner:npg_4zqVsO2sJeUS@ep-tiny-scene-bgmszqe1-pooler.c-2.eu-central-1.aws.neon.tech/neondb?sslmode=require
PUBLIC_NEON_LAUNCHPAD_CLAIM_URL=https://neon.new/database/aefc1112-0419-323a-97d4-05254da94551
```

**Three key values are created:**
- `DATABASE_URL` - Standard connection string for direct database connection
- `DATABASE_URL_POOLER` - Connection pooler string for serverless/edge functions
- `PUBLIC_NEON_LAUNCHPAD_CLAIM_URL` - URL to claim the database to your Neon account

### Package.json Scripts

Integrate Neon Launchpad into your development workflow using npm scripts:

#### Basic Setup

```json
{
  "scripts": {
    "setup-db": "npx get-db",
    "setup-db:seed": "npx get-db --seed ./init.sql"
  }
}
```

#### Auto-Setup Before Development

```json
{
  "scripts": {
    "predev": "npx get-db --yes --seed ./init.sql",
    "dev": "next dev"
  }
}
```

When you run `npm run dev`, the database will be automatically provisioned and seeded first.

#### Useful Scripts

```json
{
  "scripts": {
    "reset": "rm -f .env",
    "db:claim": "npx get-db claim"
  }
}
```

**Script explanations:**
- `reset` - Deletes `.env` file to start fresh with a new database
- `db:claim` - Opens claim URL in browser to persist database beyond 72 hours

### Verification

After running `get-db`, test the connection:

```bash
# Export the DATABASE_URL from .env
export $(grep "^DATABASE_URL=" .env | xargs)

# Test connection
psql $DATABASE_URL -c "SELECT version();"

# Or use directly without exporting
psql $(grep "^DATABASE_URL=" .env | cut -d'=' -f2) -c "SELECT version();"
```

**Expected output:**
```
PostgreSQL 17.x on x86_64-pc-linux-gnu...
```

---

## Vite Plugin Integration

For Vite-based projects, use the `vite-plugin-db` plugin to automatically provision a database during development.

> **Package Note:** This plugin was recently renamed from `@neondatabase/vite-plugin-postgres` to `vite-plugin-db`. Always use `vite-plugin-db` for new projects.

### Installation

```bash
npm install vite-plugin-db
```

### Configuration

**vite.config.js:**

```javascript
import { postgres } from 'vite-plugin-db';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    postgres({
      env: '.env.local',           // Custom .env file
      envKey: 'DATABASE_URL',      // Env variable name
      envPrefix: 'VITE_',          // Prefix for client-accessible vars
      referrer: 'npm:my-app-name', // Track usage (optional)
      seed: {
        type: 'sql-script',
        path: './init.sql',        // SQL file to run after DB creation
      },
    }),
    react(),
  ],
});
```

### Configuration Options

| Option      | Type   | Description                      | Default        |
| ----------- | ------ | -------------------------------- | -------------- |
| `env`       | string | Path to the .env file            | `.env`         |
| `envKey`    | string | Name of the environment variable | `DATABASE_URL` |
| `envPrefix` | string | Prefix for public env vars       | `PUBLIC_`      |
| `referrer`  | string | Track usage source (optional)    | -              |
| `seed`      | object | Seeding config (optional)        | -              |

**Important Notes:**

**`envPrefix`** determines which environment variables are accessible in the browser:
- **Vite projects:** Use `VITE_` (e.g., `import.meta.env.VITE_NEON_LAUNCHPAD_CLAIM_URL`)
- **Next.js projects:** Use `NEXT_PUBLIC_` when using CLI with `--prefix` flag
- Default `PUBLIC_` works for some frameworks but check your framework's documentation

**`referrer`** helps track where Neon Launchpad usage comes from:
- For apps: Use `npm:your-app-name` (e.g., `npm:my-todo-app`)
- For library publishers: Re-expose a `referrer` parameter and set to `npm:your-lib|${referrer}` to track the full chain
- This helps Neon understand usage patterns and give credit where it's due!

### How the Plugin Works

1. During `vite dev`, the plugin checks if `DATABASE_URL` exists in your `.env` file
2. If missing, it creates a new Neon database and adds credentials to `.env`
3. Executes the seed SQL script (if configured)
4. The plugin is **inactive** during production builds (`vite build`)

---

## Framework Examples

### Next.js (App Router & Pages Router)

Next.js doesn't use Vite, so use the CLI approach with package.json scripts.

**package.json:**

```json
{
  "scripts": {
    "predev": "npx get-db --yes --seed ./init.sql --prefix NEXT_PUBLIC_",
    "dev": "next dev",
    "setup-db": "npx get-db --prefix NEXT_PUBLIC_"
  }
}
```

**App Router - Server Component:**

```typescript
import { Pool } from 'pg';

export default async function Home() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  
  const { rows } = await pool.query('SELECT version()');
  await pool.end();
  
  return <div>{rows[0].version}</div>;
}
```

**Client-side access (claim URL only):**

```typescript
'use client';

export function ClaimButton() {
  const claimUrl = process.env.NEXT_PUBLIC_NEON_LAUNCHPAD_CLAIM_URL;
  return <a href={claimUrl}>Claim Database</a>;
}
```

⚠️ **Security:** `DATABASE_URL` and `DATABASE_URL_POOLER` are server-only and will NOT be exposed to the client, even with prefixes. Only the claim URL needs to be public.

### React with Vite

**vite.config.js:**

```javascript
import { postgres } from 'vite-plugin-db';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    postgres({
      env: '.env.local',
      envKey: 'DATABASE_URL',
      envPrefix: 'VITE_',          // Required for Vite
      referrer: 'npm:my-app-name', // Track usage (optional)
      seed: {
        type: 'sql-script',
        path: './init.sql',
      },
    }),
    react(),
  ],
});
```

**Accessing the claim URL:**

```jsx
function App() {
  // Must use VITE_ prefix for client-side access in Vite
  const claimUrl = import.meta.env.VITE_NEON_LAUNCHPAD_CLAIM_URL;
  
  return (
    <a href={claimUrl} target="_blank" rel="noopener noreferrer">
      Claim Database
    </a>
  );
}
```

**Note:** For actual database queries from React, you'll need a backend API since browsers can't connect directly to Postgres.

### Vue, Svelte, and Other Vite Frameworks

The Vite plugin integration is **identical** for all Vite-based frameworks (Vue, Svelte, Solid, Preact, etc.).

**Just swap the framework plugin:**

```javascript
// Vue
import { postgres } from 'vite-plugin-db';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    postgres({ 
      envPrefix: 'VITE_',  // Required for Vite
      // ... other options 
    }), 
    vue()
  ],
});
```

All Vite frameworks use `import.meta.env.VITE_` for client-side environment variables.

### Other Frameworks

For frameworks not listed above (SvelteKit, Remix, Nuxt, Astro, etc.), use the **CLI approach** with package.json scripts:

```json
{
  "scripts": {
    "predev": "npx get-db --yes",
    "dev": "your-framework-dev-command"
  }
}
```

---

## Working Examples

This repository includes three working examples demonstrating different integration methods:

### 1. CLI Example (`example-cli-basic/`)
Basic Node.js example using CLI commands. No framework, just database connection.

```bash
cd example-cli-basic
npm install
npm run setup-db:seed
npm run test:connection
```

### 2. React + Vite Example (`example-react-vite/`)
React application with automatic database provisioning via Vite plugin.

```bash
cd example-react-vite
npm install
npm run dev
```

### 3. Next.js App Router Example (`example-nextjs-app-router/`)
Next.js application using package.json scripts and Server Components.

```bash
cd example-nextjs-app-router
npm install
npm run dev
```

**All examples include:**
- Working `init.sql` seed file
- Database connection code
- Reset workflow (`npm run reset`)
- Comprehensive README

---

## Package Manager Variations

Neon Launchpad CLI works with all major package managers:

| Package Manager | Command                 |
| --------------- | ----------------------- |
| npm             | `npx get-db`            |
| yarn            | `yarn dlx get-db`       |
| pnpm            | `pnpm dlx get-db`       |
| bun             | `bunx get-db`           |
| deno            | `deno run -A get-db`    |

All commands produce identical output and behavior. Add any CLI options (e.g., `--seed ./init.sql --yes`) after the command.

---

## Troubleshooting

### Common Issues

**Issue: Want to create a fresh database / reset the example**

**Solution:** 
- Delete the `.env` (or `.env.local`) file: `rm .env`
- Run setup again: `npx get-db` or `npm run dev`
- **Or use the reset script** (in examples): `npm run reset && npm run dev`

**Issue: Connection string not written to .env file**

**Solution:** 
- Check that you have write permissions in the directory
- Verify the `--env` path is correct (default is `./.env`)
- Try specifying the full path: `npx get-db --env /full/path/to/.env`

**Issue: Seed file not found**

**Solution:**
- Ensure the path is relative to your project root
- Check the file exists: `ls ./init.sql`
- Try absolute path: `npx get-db --seed /full/path/to/init.sql`

**Issue: Can't connect to database**

**Solution:**
- Check your internet connection
- Verify firewall allows outbound connections on port 5432
- Confirm the connection string format is correct
- Try the pooler connection: `DATABASE_URL_POOLER`

**Issue: Vite plugin not creating database**

**Solution:**
- The plugin only runs if the env variable is missing
- Delete the env variable from `.env` and restart `vite dev`
- Or use `npm run reset` (see example projects)

**Issue: `psql $DATABASE_URL` fails with "No such file or directory"**

**Solution:**
- The `.env` file isn't automatically loaded in your shell
- Export it first: `export $(grep DATABASE_URL .env | xargs)`
- Then run: `psql $DATABASE_URL`

### Verification Checklist

- [ ] `.env` file exists in project root (or custom location)
- [ ] `.env` contains `DATABASE_URL`, `DATABASE_URL_POOLER`, and claim URL
- [ ] Can connect using psql: `psql $(grep DATABASE_URL .env | cut -d'=' -f2) -c "SELECT version();"`
- [ ] Seed file executed successfully (if provided)
- [ ] Claim URL is accessible in browser

---

## Best Practices

### When to Use CLI vs Vite Plugin

**Use CLI (`npx get-db`) when:**
- Working with non-Vite frameworks (Next.js, Nuxt, Remix)
- You want explicit control over when the database is created
- Integrating with CI/CD pipelines

**Use Vite Plugin when:**
- Building with Vite (React, Vue, Svelte, etc.)
- You want automatic database provisioning on first run
- You need automatic seeding during development

### Environment File Management

**Always add `.env` files to `.gitignore`:**

```gitignore
# Environment files
.env
.env.local
.env.development
.env.production
```

**Why:** Connection strings contain credentials that should never be committed to version control.

**For teams:** Share the setup process (e.g., `npm run setup-db`), not the actual `.env` file.

### Database Persistence

**Databases expire after 72 hours unless claimed.**

**To persist a database:**

```bash
npx get-db claim
```

This opens the claim URL in your browser. Sign in to your Neon account (or create one) and follow the prompts to claim the database.

### CI/CD Environments

**Use the `--yes` flag to skip prompts:**

```json
{
  "scripts": {
    "ci:setup": "npx get-db --yes"
  }
}
```

**Important:** Databases are ephemeral (72 hours). For CI/CD:
- Create a fresh database for each test run
- Don't rely on claimed databases for automated testing
- Consider Neon's branching feature for production-like test data

### Security Considerations

1. **Never commit `.env` files** - Add them to `.gitignore`
2. **Use different databases for dev/staging/production** - Don't share connection strings
3. **Use `DATABASE_URL_POOLER` for serverless** - Better for edge functions and serverless environments
4. **Rotate credentials regularly** - Especially for long-lived claimed databases
5. **Limit database access** - Use Neon's IP allowlist feature for production databases

---

## Quick Reference

### Decision Table

| Use Case               | Recommended Method      | Example                                   |
| ---------------------- | ----------------------- | ----------------------------------------- |
| Quick CLI setup        | npx                     | `npx get-db`                              |
| Vite-based project     | Vite plugin             | `npm install vite-plugin-db`              |
| Next.js                | package.json script     | `"predev": "npx get-db --yes"`            |
| Other non-Vite frameworks | package.json script  | `"predev": "npx get-db --yes"`            |
| Database seeding       | CLI or Vite plugin      | `--seed ./init.sql` or plugin config      |
| CI/CD testing          | CLI with --yes flag     | `npx get-db --yes`                        |
| Claim database         | CLI claim command       | `npx get-db claim`                        |

### Official Resources

- **Official Documentation:** [neon.com/docs/reference/neon-launchpad](https://neon.com/docs/reference/neon-launchpad)
- **GitHub - neondb CLI:** [github.com/neondatabase/neondb-cli/tree/main/packages/neondb](https://github.com/neondatabase/neondb-cli/tree/main/packages/neondb)
- **GitHub - Vite Plugin:** [github.com/neondatabase/neondb-cli/tree/main/packages/vite-plugin-postgres](https://github.com/neondatabase/neondb-cli/tree/main/packages/vite-plugin-postgres)
- **Blog Post:** [Neon Launchpad: A Tool For Instant Postgres, No Login Needed](https://neon.com/blog/neon-launchpad)
- **Claimable Database Integration API:** [neon.com/docs/workflows/claimable-database-integration](https://neon.com/docs/workflows/claimable-database-integration)

---

**Last Updated:** October 2025  
**Package Versions:** `get-db` (latest), `vite-plugin-db` (latest)
