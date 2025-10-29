import { Pool } from 'pg';
import { NextResponse } from 'next/server';

export async function GET() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    // Test basic connection
    const versionResult = await pool.query('SELECT version()');
    
    // Get todo count
    const countResult = await pool.query('SELECT COUNT(*) FROM todos');
    
    // Get completed count
    const completedResult = await pool.query('SELECT COUNT(*) FROM todos WHERE completed = true');

    return NextResponse.json({
      success: true,
      message: 'Database connection successful',
      data: {
        postgres_version: versionResult.rows[0].version.split(',')[0],
        todos_count: parseInt(countResult.rows[0].count),
        completed_count: parseInt(completedResult.rows[0].count),
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  } finally {
    await pool.end();
  }
}

