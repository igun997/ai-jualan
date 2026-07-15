import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) throw new Error('DATABASE_URL is not set');

const client = mysql.createPool(databaseUrl);
const db = drizzle(client);

// Keep schema-affecting options/plugins aligned with auth.ts. This config avoids SvelteKit aliases
// because the Better Auth CLI does not resolve $app/env/private.
export const auth = betterAuth({
	database: drizzleAdapter(db, { provider: 'mysql' }),
	emailAndPassword: { enabled: true }
});
