import { api } from './client';

export async function loginApi(payload: { username: string; password: string }) {
    await api.post('auth/login', payload);
    return true;
}

export async function logoutApi() {
    await api.post('auth/logout');
    return true;
}

export async function meApi(): Promise<{ isAdmin: boolean }> {
    const res = await api.get('auth/me');
    return res.data;
}
