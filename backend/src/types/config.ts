import 'dotenv/config';

export const PORT = Number(process.env.PORT ?? 4000);
export const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';

export const PG_HOST = process.env.PG_HOST ?? 'localhost';
export const PG_PORT = Number(process.env.POSTGRES_PORT ?? process.env.PG_PORT ?? 5432);
export const PG_USER = process.env.POSTGRES_USER ?? process.env.PG_USER ?? 'postgres';
export const PG_PASSWORD = process.env.POSTGRES_PASSWORD ?? process.env.PG_PASSWORD ?? '';
export const PG_DATABASE = process.env.POSTGRES_DB ?? process.env.PG_DATABASE ?? 'beejee';

export const COOKIE_NAME = process.env.COOKIE_NAME ?? 'sid';
export const COOKIE_SECURE = (process.env.COOKIE_SECURE ?? 'false') === 'true';
export const COOKIE_SAMESITE = (process.env.COOKIE_SAMESITE as 'lax'|'strict'|'none'|undefined) ?? 'lax';
export const SESSION_TTL_HOURS = Number(process.env.SESSION_TTL_HOURS ?? '12');
