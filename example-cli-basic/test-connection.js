import pg from 'pg';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const { Client } = pg;

async function testConnection() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    console.log('🔌 Connecting to database...');
    await client.connect();
    console.log('✅ Connected successfully!\n');

    // Test query - get PostgreSQL version
    console.log('📊 Testing query: SELECT version()');
    const versionResult = await client.query('SELECT version()');
    console.log('✅ Query successful!');
    console.log('   PostgreSQL version:', versionResult.rows[0].version.split(',')[0]);
    console.log();

    // Get current timestamp
    console.log('📊 Testing query: SELECT NOW()');
    const timeResult = await client.query('SELECT NOW()');
    console.log('✅ Query successful!');
    console.log('   Current time:', timeResult.rows[0].now);
    console.log();

    // Check if our seeded table exists
    console.log('📊 Checking for seeded tables...');
    const tablesResult = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    if (tablesResult.rows.length > 0) {
      console.log('✅ Found tables:');
      tablesResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`);
      });
    } else {
      console.log('⚠️  No tables found. Run: npm run setup-db:seed');
    }

    console.log('\n✨ All connection tests passed!');
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

testConnection();

