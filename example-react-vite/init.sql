-- Example seed file for Neon Launchpad demo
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
  ('Test connection', 'Verify database connectivity with the app', true, 'high'),
  ('Build React UI', 'Create a beautiful user interface', false, 'medium'),
  ('Deploy to production', 'Deploy your app with Neon', false, 'low')
ON CONFLICT DO NOTHING;

