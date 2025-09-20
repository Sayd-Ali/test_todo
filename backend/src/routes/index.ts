import { Router } from 'express';
import auth from './auth';
import tasks from './task';

const router = Router();
router.use('/api/auth', auth);
router.use('/api/tasks', tasks);
export default router;
