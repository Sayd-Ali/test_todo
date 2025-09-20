import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchTasksApi, createTaskApi, patchTaskApi } from '../../api/tasks';
import type { Task, TaskFilters } from '../../api/tasks';

type State = {
    items: Task[];
    total: number;
    totalPages: number;
    loading: boolean;
    error?: string;
    sortBy: TaskFilters['sortBy'];
    order: TaskFilters['order'];
    page: number;
    pageSize: number;

    notify?: string;
};

const initialState: State = {
    items: [],
    total: 0,
    totalPages: 0,
    loading: false,
    sortBy: 'name',
    order: 'asc',
    page: 1,
    pageSize: 3,
};

export const fetchTasks = createAsyncThunk(
    'tasks/fetch',
    async (_: void, { getState }) => {
        const s = getState() as { tasks: State };
        return await fetchTasksApi({
            sortBy: s.tasks.sortBy,
            order: s.tasks.order,
            page: s.tasks.page,
            pageSize: s.tasks.pageSize,
        });
    }
);

export const createTask = createAsyncThunk(
    'tasks/create',
    async (payload: { username: string; email: string; text: string }) => {
        const t = await createTaskApi(payload);
        return t;
    }
);

export const patchTask = createAsyncThunk(
    'tasks/patch',
    async ({ id, patch }: { id: number; patch: { text?: string; isCompleted?: boolean } }) => {
        const t = await patchTaskApi(id, patch);
        return t;
    }
);

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setSort(state, action: PayloadAction<{ sortBy: State['sortBy']; order?: State['order'] }>) {
            const { sortBy, order } = action.payload;
            if (state.sortBy === sortBy && order == null) {
                state.order = state.order === 'asc' ? 'desc' : 'asc';
            } else {
                state.sortBy = sortBy;
                if (order) state.order = order;
            }
            state.page = 1;
        },
        setPage(state, action: PayloadAction<number>) {
            state.page = action.payload;
        },
        clearNotify(state) {
            state.notify = undefined;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTasks.pending, (s) => { s.loading = true; s.error = undefined; })
            .addCase(fetchTasks.fulfilled, (s, a) => {
                s.loading = false;
                s.items = a.payload.data;
                s.total = a.payload.total;
                s.totalPages = a.payload.totalPages;
            })
            .addCase(fetchTasks.rejected, (s, a) => {
                s.loading = false;
                s.error = a.error.message || 'Failed to load tasks';
            });

        builder
            .addCase(createTask.fulfilled, (s) => {
                s.notify = 'Задача успешно добавлена';
            });

        builder
            .addCase(patchTask.fulfilled, (s, a) => {
                const idx = s.items.findIndex(i => i.id === a.payload.id);
                if (idx >= 0) s.items[idx] = a.payload;
            });
    }
});

export const { setSort, setPage, clearNotify } = tasksSlice.actions;
export default tasksSlice.reducer;
