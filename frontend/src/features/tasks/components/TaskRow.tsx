import styled from 'styled-components';
import type { Task } from '../../../api/tasks';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { patchTask, fetchTasks } from '../tasksSlice';
import { useState } from 'react';
import { Badge, Button, Textarea } from '../../../components/ui';

export default function TaskRow({ t }: { t: Task }) {
    const { isAdmin } = useAppSelector(s => s.auth);
    const dispatch = useAppDispatch();
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(t.text);

    const saveText = async () => {
        await dispatch(patchTask({ id: t.id, patch: { text } }));
        setEditing(false);
    };
    const toggleComplete = async () => {
        await dispatch(patchTask({ id: t.id, patch: { isCompleted: !t.isCompleted } }));
        dispatch(fetchTasks());
    };

    return (
        <Item $done={t.isCompleted}>
            <Meta>
                <div><strong>{t.username}</strong> · {t.email}</div>
                <Flags>
                    {t.isCompleted && <Badge $ok>выполнено</Badge>}
                    {t.editedByAdmin && <Badge>отредактировано администратором</Badge>}
                </Flags>
            </Meta>

            <div>
                {editing ? (
                    <Textarea rows={3} value={text} onChange={e => setText(e.target.value)} />
                ) : (
                    <Pre>{t.text}</Pre>
                )}
            </div>

            {isAdmin && (
                <Actions>
                    {editing ? (
                        <>
                            <Button onClick={saveText}>Сохранить</Button>
                            <Button variant="ghost" onClick={() => { setText(t.text); setEditing(false); }}>Отмена</Button>
                        </>
                    ) : (
                        <>
                            <Button onClick={() => setEditing(true)}>Редактировать</Button>
                            <Button onClick={toggleComplete}>{t.isCompleted ? 'Снять отметку' : 'Отметить выполнено'}</Button>
                        </>
                    )}
                </Actions>
            )}
        </Item>
    );
}

const Item = styled.div<{ $done?: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing(3)};
  background: #111319;
  ${({ $done }) => $done ? 'outline:1px solid rgba(22,163,74,.4);' : ''}
`;

const Meta = styled.div`
  display: flex; justify-content: space-between; align-items: center; gap: ${({ theme }) => theme.spacing(3)};
`;

const Pre = styled.pre`
  white-space: pre-wrap; margin: ${({ theme }) => theme.spacing(2)} 0 0;
  color: ${({ theme }) => theme.colors.text};
`;

const Actions = styled.div` 
  display:flex; 
  gap:${({ theme }) => theme.spacing(2)}; 
  margin-top:${({ theme }) => theme.spacing(2)}; 
`;

const Flags = styled.div` 
  display:flex; 
  gap:${({ theme }) => theme.spacing(2)}; 
`;
