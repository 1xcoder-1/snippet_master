import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

// This is required because Edge functions like NextAuth callbacks
// can't always hold long-lived TCP connections. neon-http is perfect here.
const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
