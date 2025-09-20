import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { closeLogin, login } from '../authSlice';
import { Button, Card, Field, Input } from '../../../components/ui';
import { useState } from 'react';

export default function LoginModal() {
    const { loginOpen, loading, error } = useAppSelector(s => s.auth);
    const dispatch = useAppDispatch();
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('123');

    if (!loginOpen) return null;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await dispatch(login({ username, password }));
    };

    return (
        <Backdrop>
            <Card as="form" onSubmit={submit} style={{ width: 360 }}>
                <Title>Вход администратора</Title>
                <Field><span>Логин</span><Input value={username} onChange={e=>setUsername(e.target.value)} /></Field>
                <Field><span>Пароль</span><Input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></Field>
                {error && <div style={{ color:'#ffb4b4' }}>{error}</div>}
                <Actions>
                    <Button disabled={loading} type="submit">{loading ? '...' : 'Войти'}</Button>
                    <Button variant="ghost" type="button" onClick={() => dispatch(closeLogin())}>Отмена</Button>
                </Actions>
            </Card>
        </Backdrop>
    );
}

const Backdrop = styled.div`
  position: fixed; 
  inset:0; 
  background: ${({ theme }) => theme.colors.overlay};
  display:flex; 
  align-items:center; 
  justify-content:center; 
  z-index:${({ theme }) => theme.z.modal};
`;

const Actions = styled.div` 
  display:flex; 
  gap:${({ theme }) => theme.spacing(2)}; 
  justify-content:flex-end; 
  margin-top:${({ theme }) => theme.spacing(3)}; 
`;

const Title = styled.h3` 
  margin:0 0 ${({ theme }) => theme.spacing(3)}; 
`;
