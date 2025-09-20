import axios from 'axios';

export const API_BASE =
    import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true,
});

export type ApiListResponse<T> = {
    data: T[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
    sortBy: 'name'|'email'|'status';
    order: 'asc'|'desc';
};
