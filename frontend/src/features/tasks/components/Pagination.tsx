import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { setPage, fetchTasks } from '../tasksSlice';
import { Button } from '../../../components/ui';

export default function Pagination() {
    const { page, totalPages } = useAppSelector(s => s.tasks);
    const dispatch = useAppDispatch();
    if (totalPages <= 1) return null;

    const goto = (p: number) => { dispatch(setPage(p)); dispatch(fetchTasks()); };
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <Row>
            <Button $variant="ghost" disabled={page === 1} onClick={() => goto(page - 1)}>Назад</Button>
            {pages.map(p => (
                <Button key={p} $variant={p === page ? 'solid' : 'ghost'} onClick={() => goto(p)}>{p}</Button>
            ))}
            <Button $variant="ghost" disabled={page === totalPages} onClick={() => goto(page + 1)}>Вперёд</Button>
        </Row>
    );
}

const Row = styled.div` 
  display:flex; 
  gap:${({ theme }) => theme.spacing(2)}; 
  margin-top:${({ theme }) => theme.spacing(3)}; 
  justify-content:center; 
`;
