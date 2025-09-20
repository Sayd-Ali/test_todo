import styled from 'styled-components';
import { Button, Card, Field, Input, Textarea, ErrorText } from '../../../components/ui';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { createTask, fetchTasks, clearNotify } from '../tasksSlice';
import { useEffect, useState } from 'react';

export default function CreateTaskForm() {
    const dispatch = useAppDispatch();
    const notify = useAppSelector(s => s.tasks.notify);

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [text, setText] = useState('');
    const [errors, setErrors] = useState<{username?: string; email?: string; text?: string}>({});

    const validate = () => {
        const errs: any = {};
        if (!username.trim()) errs.username = 'Имя обязательно';
        if (!email.trim()) errs.email = 'Email обязателен';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Неверный email';
        if (!text.trim()) errs.text = 'Текст обязателен';
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        await dispatch(createTask({ username, email, text }));
        setUsername(''); setEmail(''); setText('');
        await dispatch(fetchTasks());
    };

    useEffect(() => {
        if (notify) {
            const t = setTimeout(() => dispatch(clearNotify()), 2500);
            return () => clearTimeout(t);
        }
    }, [notify, dispatch]);

    return (
        <Card as="form" onSubmit={submit} noValidate>
            <Title>Создать задачу</Title>

            <Field>
                <span>Имя пользователя</span>
                <Input value={username} onChange={e=>setUsername(e.target.value)} />
                {errors.username && <ErrorText>{errors.username}</ErrorText>}
            </Field>

            <Field>
                <span>Email</span>
                <Input value={email} onChange={e=>setEmail(e.target.value)} />
                {errors.email && <ErrorText>{errors.email}</ErrorText>}
            </Field>

            <Field>
                <span>Текст задачи</span>
                <Textarea rows={3} value={text} onChange={e=>setText(e.target.value)} />
                {errors.text && <ErrorText>{errors.text}</ErrorText>}
            </Field>

            <Button type="submit">Сохранить</Button>
            {notify && <div style={{ marginTop: 8, color: '#a7f3d0' }}>{notify}</div>}
        </Card>
    );
}

const Title = styled.h3` 
  margin: 0 0 ${({ theme }) => theme.spacing(3)}; 
`;
