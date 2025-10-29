-- Next.js App Router Example Schema
-- Creates a simple todos application

CREATE TABLE IF NOT EXISTS todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  priority VARCHAR(20) DEFAULT 'medium',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample todos
INSERT INTO todos (title, description, completed, priority) VALUES
  ('Set up Neon database', 'Use npx get-db to provision a database', true, 'high'),
  ('Test connection', 'Verify database connectivity with Server Components', true, 'high'),
  ('Build Next.js app', 'Create pages with App Router', false, 'medium'),
  ('Deploy to Vercel', 'Deploy your Next.js app', false, 'low')
ON CONFLICT DO NOTHING;

