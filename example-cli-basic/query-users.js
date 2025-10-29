import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Client } = pg;

async function queryTodos() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('📝 Querying todos from database...\n');

    // Get all todos
    const result = await client.query(`
      SELECT id, title, description, completed, priority, created_at
      FROM todos
      ORDER BY 
        CASE priority
          WHEN 'high' THEN 1
          WHEN 'medium' THEN 2
          WHEN 'low' THEN 3
        END,
        created_at DESC
    `);

    if (result.rows.length === 0) {
      console.log('⚠️  No todos found. Run: npm run setup-db:seed');
      return;
    }

    console.log(`Found ${result.rows.length} todos:\n`);

    result.rows.forEach((todo, index) => {
      const status = todo.completed ? '✅' : '⬜';
      const priority = todo.priority.toUpperCase().padEnd(6);
      console.log(`${index + 1}. ${status} [${priority}] ${todo.title}`);
      if (todo.description) {
        console.log(`   ${todo.description}`);
      }
      console.log();
    });

    // Get stats
    const statsResult = await client.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE completed = true) as completed,
        COUNT(*) FILTER (WHERE completed = false) as pending,
        COUNT(*) FILTER (WHERE priority = 'high') as high_priority
      FROM todos
    `);

    const stats = statsResult.rows[0];
    console.log('📊 Statistics:');
    console.log(`   Total: ${stats.total}`);
    console.log(`   Completed: ${stats.completed}`);
    console.log(`   Pending: ${stats.pending}`);
    console.log(`   High Priority: ${stats.high_priority}`);

  } catch (error) {
    console.error('❌ Query failed:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

queryTodos();

