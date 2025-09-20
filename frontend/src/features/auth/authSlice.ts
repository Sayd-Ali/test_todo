import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loginApi, logoutApi, meApi } from '../../api/auth';

type State = {
    isAdmin: boolean;
    loading: boolean;
    error?: string;
    loginOpen: boolean;
};

const initialState: State = {
    isAdmin: false,
    loading: false,
    loginOpen: false,
};

export const login = createAsyncThunk('auth/login', async (payload: { username: string; password: string }) => {
    await loginApi(payload);
    const me = await meApi();
    return me.isAdmin;
});

export const logout = createAsyncThunk('auth/logout', async () => {
    await logoutApi();
    return true;
});

export const checkMe = createAsyncThunk('auth/checkMe', async () => {
    try {
        const me = await meApi();
        return me.isAdmin;
    } catch {
        return false;
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        openLogin(state) { state.loginOpen = true; },
        closeLogin(state) { state.loginOpen = false; state.error = undefined; },
    },
    extraReducers: (b) => {
        b.addCase(login.pending, (s) => { s.loading = true; s.error = undefined; });
        b.addCase(login.fulfilled, (s, a) => { s.loading = false; s.isAdmin = a.payload; s.loginOpen = false; });
        b.addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.error.message || 'Auth failed'; });

        b.addCase(logout.fulfilled, (s) => { s.isAdmin = false; });

        b.addCase(checkMe.fulfilled, (s, a) => { s.isAdmin = a.payload; });
    }
});

export const { openLogin, closeLogin } = authSlice.actions;
export default authSlice.reducer;
