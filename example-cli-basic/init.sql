-- Basic database schema for CLI example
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
  ('Test connection', 'Run test-connection.js to verify database connectivity', true, 'high'),
  ('Query data', 'Use query-users.js to retrieve seeded data', false, 'medium'),
  ('Build your app', 'Start building your application with Postgres', false, 'low')
ON CONFLICT DO NOTHING;

