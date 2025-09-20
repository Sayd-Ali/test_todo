import 'reflect-metadata';
import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { errors as celebrateErrors } from 'celebrate';
import router from './routes';
import { requestLogger, errorLogger } from './middleware/logger';
import errorHandler from './errors/default';
import { CLIENT_ORIGIN } from './types/config';
import { AppDataSource } from './types/data-source';
import { ensureAdminSeed } from './controllers/auth';

const app = express();

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(requestLogger);
app.get('/api/health', (_req: Request, res: Response) => res.json({ ok: true }));
app.use(router);
app.use(errorLogger);
app.use(celebrateErrors());
app.use(errorHandler);

export async function initApp() {
    await AppDataSource.initialize();
    await ensureAdminSeed();
    console.log('✅ PostgreSQL connected (TypeORM)');
    return app;
}
