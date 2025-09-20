import { api } from './client';
import type { ApiListResponse } from './client';

export type Task = {
    id: number;
    username: string;
    email: string;
    text: string;
    isCompleted: boolean;
    editedByAdmin: boolean;
};

export type TaskFilters = {
    sortBy: 'name'|'email'|'status';
    order: 'asc'|'desc';
    page: number;
    pageSize: number;
};

export async function fetchTasksApi(filters: TaskFilters) {
    const { sortBy, order, page, pageSize } = filters;
    const res = await api.get<ApiListResponse<Task>>('tasks', {
        params: { sortBy, order, page, pageSize },
    });
    return res.data;
}

export async function createTaskApi(payload: { username: string; email: string; text: string }) {
    const res = await api.post<Task>('tasks', payload);
    return res.data;
}

export async function patchTaskApi(id: number, patch: { text?: string; isCompleted?: boolean }) {
    const res = await api.patch<Task>(`tasks/${id}`, patch);
    return res.data;
}
