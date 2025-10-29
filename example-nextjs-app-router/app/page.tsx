import { Pool } from 'pg';

type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: string;
  created_at: string;
};

async function getTodos(): Promise<Todo[]> {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    const { rows } = await pool.query<Todo>(`
      SELECT 
        id,
        title,
        description,
        completed,
        priority,
        created_at
      FROM todos
      ORDER BY 
        CASE priority
          WHEN 'high' THEN 1
          WHEN 'medium' THEN 2
          WHEN 'low' THEN 3
        END,
        created_at DESC
    `);
    return rows;
  } catch (error) {
    console.error('Database query failed:', error);
    return [];
  } finally {
    await pool.end();
  }
}

export default async function Home() {
  const todos = await getTodos();
  const claimUrl = process.env.NEXT_PUBLIC_NEON_LAUNCHPAD_CLAIM_URL;

  return (
    <main className="container">
      <header className="header">
        <h1>🚀 Neon Launchpad + Next.js</h1>
        <p>App Router Example with Server Components</p>
      </header>

      {claimUrl && (
        <div className="status-card success">
          <h2>✅ Database Connected</h2>
          <p>Your Neon database is provisioned and ready!</p>
          <a href={claimUrl} target="_blank" rel="noopener noreferrer" className="claim-link">
            Claim this database →
          </a>
        </div>
      )}

      <div className="content">
        <section>
          <div className="section-header">
            <h2>✅ Todos ({todos.length})</h2>
            <a href="/api/test" className="test-link">
              Test API Route →
            </a>
          </div>
          
          {todos.length === 0 ? (
            <div className="empty-state">
              <p>No todos found. Run the seed command:</p>
              <code>npm run setup-db:seed</code>
            </div>
          ) : (
            <div className="posts-grid">
              {todos.map((todo) => (
                <article key={todo.id} className={`post-card ${todo.completed ? 'completed' : ''}`}>
                  <div className="todo-header">
                    <span className="todo-status">{todo.completed ? '✅' : '⬜'}</span>
                    <span className={`priority-badge priority-${todo.priority}`}>
                      {todo.priority}
                    </span>
                  </div>
                  <h3>{todo.title}</h3>
                  <p>{todo.description}</p>
                  <time>{new Date(todo.created_at).toLocaleDateString()}</time>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="info-section">
          <h3>How This Works</h3>
          <ol>
            <li>The <code>predev</code> script runs <code>npx get-db</code> automatically</li>
            <li>Database credentials are written to <code>.env</code></li>
            <li>This page uses Server Components to query the database</li>
            <li>No client-side JavaScript needed for data fetching!</li>
          </ol>
        </section>

        <section className="info-section">
          <h3>Try These Commands</h3>
          <div className="commands">
            <div>
              <strong>View connection string:</strong>
              <code>cat .env | grep DATABASE_URL</code>
            </div>
            <div>
              <strong>Export it:</strong>
              <code>export $(grep DATABASE_URL .env | xargs)</code>
            </div>
            <div>
              <strong>Connect with psql:</strong>
              <code>psql $DATABASE_URL</code>
            </div>
            <div>
              <strong>Query todos:</strong>
              <code>SELECT title, completed, priority FROM todos;</code>
            </div>
            <div>
              <strong>Re-seed database:</strong>
              <code>npm run setup-db:seed</code>
            </div>
          </div>
        </section>
      </div>

      <footer className="footer">
        <p>
          Learn more: 
          <a href="https://neon.com/docs/reference/neon-launchpad" target="_blank" rel="noopener noreferrer">
            Neon Launchpad Docs
          </a>
        </p>
      </footer>
    </main>
  );
}

