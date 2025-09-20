import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { setSort, fetchTasks } from '../tasksSlice';

export default function SortBar() {
    const dispatch = useAppDispatch();
    const { sortBy, order } = useAppSelector(s => s.tasks);

    const click = (col: 'name'|'email'|'status') => {
        dispatch(setSort({ sortBy: col }));
        dispatch(fetchTasks());
    };

    const label = (col: 'name'|'email'|'status', text: string) =>
        `${text} ${sortBy === col ? (order === 'asc' ? '▲' : '▼') : ''}`;

    return (
        <Wrap>
            <SortLink $active={sortBy==='name'} onClick={() => click('name')}>{label('name','Имя пользователя')}</SortLink>
            <SortLink $active={sortBy==='email'} onClick={() => click('email')}>{label('email','Email')}</SortLink>
            <SortLink $active={sortBy==='status'} onClick={() => click('status')}>{label('status','Статус')}</SortLink>
        </Wrap>
    );
}

const Wrap = styled.div`
  display: flex; gap: ${({ theme }) => theme.spacing(3)};
  margin-bottom: ${({ theme }) => theme.spacing(2)};
  color: ${({ theme }) => theme.colors.muted};
`;

const SortLink = styled.button<{ $active?: boolean }>`
  background: transparent; border: none; cursor: pointer;
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.muted};
  &:hover { color: ${({ theme }) => theme.colors.text}; }
`;
