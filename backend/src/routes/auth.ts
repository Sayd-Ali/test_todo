import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, logout, me } from '../controllers/auth';

const limiter = rateLimit({ windowMs: 10 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });

const r = Router();
r.post('/login', limiter, login);
r.post('/logout', logout);
r.get('/me', me);
export default r;
