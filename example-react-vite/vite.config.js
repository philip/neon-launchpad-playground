import { postgres } from 'vite-plugin-db';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    postgres({
      env: '.env.local',           // Custom .env file
      envKey: 'DATABASE_URL',      // Env variable name
      envPrefix: 'VITE_',          // Prefix for client-accessible vars (Vite uses VITE_ not PUBLIC_)
      referrer: 'npm:neon-launchpad-example-react-vite', // Track usage (optional)
      seed: {
        type: 'sql-script',
        path: './init.sql',        // SQL file to run after DB creation
      },
    }),
    react(),
  ],
});

