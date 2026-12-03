import { handle, json } from '@/lib/http';
import { getDb } from '@/lib/db/mysql';
import type { RowDataPacket } from 'mysql2/promise';

export const dynamic = 'force-dynamic';

export const GET = handle(async () => {
  try {
    const db = await getDb();
    if (db.kind !== 'mysql') {
      return json({ ok: false, database: 'unavailable', error: 'MySQL is required.' }, 503);
    }
    await db.pool.query('SELECT 1');
    const [rows] = await db.pool.query<(RowDataPacket & { TABLE_NAME: string })[]>(
      `SELECT TABLE_NAME FROM information_schema.TABLES
       WHERE TABLE_SCHEMA = DATABASE()
       ORDER BY TABLE_NAME`,
    );
    return json({
      ok: true,
      database: 'mysql',
      databaseName: process.env.DB_NAME,
      tables: rows.map((row) => row.TABLE_NAME),
    });
  } catch (error) {
    console.error('MySQL health check failed.', error);
    return json({
      ok: false,
      database: 'mysql',
      databaseName: process.env.DB_NAME || null,
      error: 'Database connection or schema check failed.',
    }, 503);
  }
});
