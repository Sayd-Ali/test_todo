import { NextFunction, Request, Response } from 'express';
import { AppDataSource } from '../types/data-source';
import { Session } from '../entities/session';
import { COOKIE_NAME } from '../types/config';

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
    const sid = req.cookies?.[COOKIE_NAME];
    if (!sid) return res.status(401).json({ message: 'Unauthorized' });

    const repo = AppDataSource.getRepository(Session);
    const session = await repo.findOne({ where: { id: sid }, relations: { user: true } });
    if (!session || new Date(session.expiresAt) <= new Date()) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    (req as any).userId = session.userId;
    next();
}
