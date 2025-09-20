import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { AppDataSource } from '../types/data-source';
import { User } from '../entities/user';
import { Session } from '../entities/session';
import { COOKIE_NAME, COOKIE_SECURE, COOKIE_SAMESITE, SESSION_TTL_HOURS } from '../types/config';

export async function ensureAdminSeed() {
    const repo = AppDataSource.getRepository(User);
    const exists = await repo.findOne({ where: { username: 'admin' } });
    if (!exists) {
        const hash = await bcrypt.hash('123', 10);
        await repo.save(repo.create({ username: 'admin', password: hash }));
    }
}

export async function login(req: Request, res: Response, next: NextFunction) {
    try {
        const { username, password } = req.body as { username?: string; password?: string };
        if (!username || !password) return res.status(400).json({ message: 'Обязательные поля' });

        const users = AppDataSource.getRepository(User);
        const user = await users.findOne({ where: { username } });
        if (!user) return res.status(401).json({ message: 'Неверные реквизиты' });

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.status(401).json({ message: 'Неверные реквизиты' });

        const sid = randomUUID();
        const expiresAt = new Date(Date.now() + SESSION_TTL_HOURS * 3600 * 1000);
        const sessions = AppDataSource.getRepository(Session);
        await sessions.save(sessions.create({ id: sid, userId: user.id, expiresAt }));

        res.cookie(COOKIE_NAME, sid, { httpOnly: true, secure: COOKIE_SECURE, sameSite: COOKIE_SAMESITE, expires: expiresAt });
        res.status(204).end();
    } catch (e) { next(e); }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
    try {
        const sid = req.cookies?.[COOKIE_NAME];
        if (sid) await AppDataSource.getRepository(Session).delete({ id: sid });
        res.clearCookie(COOKIE_NAME);
        res.status(204).end();
    } catch (e) { next(e); }
}

export async function me(req: Request, res: Response) {
    const sid = req.cookies?.[COOKIE_NAME];
    if (!sid) return res.json({ isAdmin: false });

    const session = await AppDataSource.getRepository(Session).findOne({ where: { id: sid } });
    const ok = !!session && new Date(session.expiresAt) > new Date();

    return res.json({ isAdmin: ok });
}
