import { Router } from 'express';
import { listTasks, createTask, patchTask } from '../controllers/task';
import { validateCreateTask, validateListQuery, validateUpdateTask } from '../middleware/celebrateValidators';
import { requireAdmin } from '../middleware/requireAdmin';

const r = Router();
r.get('/', validateListQuery, listTasks);
r.post('/', validateCreateTask, createTask);
r.patch('/:id', requireAdmin, validateUpdateTask, patchTask);
export default r;
