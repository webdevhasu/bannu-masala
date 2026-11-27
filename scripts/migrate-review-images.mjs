import sql from '../lib/db.js';

await sql`ALTER TABLE reviews ADD COLUMN IF NOT EXISTS images text[] DEFAULT '{}'`;
console.log('✅ images column added to reviews table');
process.exit(0);
