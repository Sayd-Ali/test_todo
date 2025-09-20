import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { openLogin, logout } from '../features/auth/authSlice';
import { Button } from './ui';

export default function Header() {
    const { isAdmin } = useAppSelector(s => s.auth);
    const dispatch = useAppDispatch();
    return (
        <Bar>
            <Title>BeeJee ToDo</Title>
            {isAdmin
                ? <Button $variant="ghost" onClick={() => dispatch(logout())}>Выйти</Button>
                : <Button onClick={() => dispatch(openLogin())}>Войти как админ</Button>
            }
        </Bar>
    );
}

const Bar = styled.header`
  position: sticky; top: 0; z-index: ${({ theme }) => theme.z.header};
  display: flex; justify-content: space-between; align-items: center;
  padding: ${({ theme }) => theme.spacing(3)} ${({ theme }) => theme.spacing(4)};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: #0f1116;
`;
const Title = styled.div` font-weight: 700; `;
