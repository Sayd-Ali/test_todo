import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { fetchTasks } from '../tasksSlice';
import TaskRow from './TaskRow';

export default function TaskList() {
    const { items, loading, error } = useAppSelector(s => s.tasks);
    const dispatch = useAppDispatch();

    useEffect(() => { dispatch(fetchTasks()); }, [dispatch]);

    if (loading) return <div className="muted">Загрузка…</div>;
    if (error) return <div className="error">{error}</div>;
    if (items.length === 0) return <div className="muted">Задач пока нет</div>;

    return (
        <div className="list">
            {items.map(t => <TaskRow key={t.id} t={t} />)}
        </div>
    );
}
