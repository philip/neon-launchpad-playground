import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [dbStatus, setDbStatus] = useState('Checking configuration...');
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  
  // Access the Vite environment variable
  const claimUrl = import.meta.env.VITE_NEON_LAUNCHPAD_CLAIM_URL;
  const hasDatabase = !!claimUrl;

  useEffect(() => {
    if (hasDatabase) {
      setDbStatus('✓ Database configured via Vite plugin');
    } else {
      setDbStatus('✗ No database configured. Run `npm run dev` to auto-provision.');
    }
  }, [hasDatabase]);

  // Fetch data from API (you would need to set up an API route)
  const testConnection = async () => {
    try {
      // In a real app, you'd have a backend API endpoint
      // For this demo, we just show that the env vars are accessible
      setDbStatus('✓ Database configured and ready');
      
      // Simulated data (in production, fetch from API)
      setUsers([
        { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'admin' },
        { id: 2, name: 'Bob Jones', email: 'bob@example.com', role: 'user' },
      ]);
      
      setPosts([
        { id: 1, title: 'Welcome to Neon Launchpad', published: true },
        { id: 2, title: 'Getting Started with Postgres', published: true },
      ]);
    } catch (err) {
      setError(err.message);
      setDbStatus('✗ Error connecting to database');
    }
  };

  return (
    <div className="App">
      <header>
        <h1>🚀 Neon Launchpad Demo</h1>
        <p>React + Vite + vite-plugin-db</p>
      </header>

      <main>
        <section className="status-card">
          <h2>Database Status</h2>
          <p className={hasDatabase ? 'status-success' : 'status-error'}>
            {dbStatus}
          </p>
          {error && <p className="error">Error: {error}</p>}
        </section>

        {hasDatabase && (
          <>
            <section className="info-card">
              <h3>Configuration Details</h3>
              <div className="info-grid">
                <div>
                  <strong>Claim URL:</strong>
                  <a 
                    href={claimUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="claim-link"
                  >
                    Claim this database
                  </a>
                </div>
                <div>
                  <strong>Expiration:</strong>
                  <span>72 hours (unless claimed)</span>
                </div>
                <div>
                  <strong>Seeded:</strong>
                  <span>✓ Todos table</span>
                </div>
              </div>
            </section>

            <section className="data-card">
              <h3>Seeded Data Preview</h3>
              <p className="note">
                Note: This is simulated data. In a real app, you'd fetch from a backend API.
              </p>
              
              <button onClick={testConnection} className="btn-primary">
                Load Sample Data
              </button>

              {users.length > 0 && (
                <div className="data-section">
                  <h4>Users ({users.length})</h4>
                  <ul className="data-list">
                    {users.map(user => (
                      <li key={user.id}>
                        <strong>{user.name}</strong> - {user.email} 
                        <span className="badge">{user.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {posts.length > 0 && (
                <div className="data-section">
                  <h4>Posts ({posts.length})</h4>
                  <ul className="data-list">
                    {posts.map(post => (
                      <li key={post.id}>
                        {post.title}
                        {post.published && <span className="badge badge-success">Published</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section className="instructions-card">
              <h3>Try These Commands</h3>
              <ol>
                <li>View your connection string: <code>cat .env.local | grep DATABASE_URL</code></li>
                <li>Export it: <code>export $(grep DATABASE_URL .env.local | xargs)</code></li>
                <li>Connect via psql: <code>psql $DATABASE_URL</code></li>
                <li>Query the seeded data: <code>SELECT * FROM todos;</code></li>
                <li>Claim your database: <code>npx get-db claim</code></li>
              </ol>
            </section>
          </>
        )}

        {!hasDatabase && (
          <section className="instructions-card">
            <h3>Getting Started</h3>
            <ol>
              <li>Stop the dev server (Ctrl+C)</li>
              <li>Delete <code>.env.local</code> if it exists</li>
              <li>Run <code>npm run dev</code> again</li>
              <li>The Vite plugin will auto-create your database</li>
            </ol>
          </section>
        )}
      </main>

      <footer>
        <p>
          Learn more: 
          <a href="https://neon.com/docs/reference/neon-launchpad" target="_blank" rel="noopener noreferrer">
            Neon Launchpad Docs
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;

