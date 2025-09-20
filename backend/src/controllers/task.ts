import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../types/data-source';
import { Task } from '../entities/task';
import HTTP_STATUS from '../constants/httpStatus';

export async function listTasks(req: Request, res: Response, next: NextFunction) {
    try {
        const sortBy = (req.query.sortBy as string) || 'name';
        const order = ((req.query.order as string) || 'asc').toUpperCase() as 'ASC'|'DESC';
        const page = Number(req.query.page || 1);
        const pageSize = Number(req.query.pageSize || 3);

        const repo = AppDataSource.getRepository(Task);
        const orderMap: any = { name: { username: order }, email: { email: order }, status: { isCompleted: order } };

        const [items, total] = await repo.findAndCount({
            order: orderMap[sortBy] ?? { username: order },
            skip: (page - 1) * pageSize,
            take: pageSize,
            select: { id:true, username:true, email:true, text:true, isCompleted:true, editedByAdmin:true },
        });

        res.json({ data: items, page, pageSize, total, totalPages: Math.ceil(total / pageSize), sortBy, order: order.toLowerCase() });
    } catch (e) { next(e); }
}

export async function createTask(req: Request, res: Response, next: NextFunction) {
    try {
        const { username, email, text } = req.body;
        const repo = AppDataSource.getRepository(Task);
        const created = await repo.save(repo.create({ username, email, text }));
        res.status(HTTP_STATUS.CREATED).json({
            id: created.id, username: created.username, email: created.email, text: created.text,
            isCompleted: created.isCompleted, editedByAdmin: created.editedByAdmin
        });
    } catch (e) { next(e); }
}

export async function patchTask(req: Request, res: Response, next: NextFunction) {
    try {
        const id = Number(req.params.id);
        const { text, isCompleted } = req.body as { text?: string; isCompleted?: boolean };
        const repo = AppDataSource.getRepository(Task);
        const task = await repo.findOneBy({ id });
        if (!task) return res.status(404).json({ message: 'Not found' });

        if (typeof isCompleted === 'boolean') task.isCompleted = isCompleted;
        if (typeof text === 'string' && text !== task.text) { task.text = text; task.editedByAdmin = true; }

        const saved = await repo.save(task);
        res.json({
            id: saved.id, username: saved.username, email: saved.email, text: saved.text,
            isCompleted: saved.isCompleted, editedByAdmin: saved.editedByAdmin
        });
    } catch (e) { next(e); }
}
