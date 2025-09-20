import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';

import Container from './components/Container';
import Header from './components/Header';
import SortBar from './features/tasks/components/SortBar';
import CreateTaskForm from './features/tasks/components/CreateTaskForm';
import TaskList from './features/tasks/components/TaskList';
import Pagination from './features/tasks/components/Pagination';
import LoginModal from './features/auth/components/LoginModal';
import { useEffect } from 'react';
import { useAppDispatch } from './app/hooks';
import { checkMe } from './features/auth/authSlice';

export default function App() {
    const dispatch = useAppDispatch();
    useEffect(() => { dispatch(checkMe()); }, [dispatch]);

    return (
        <ThemeProvider theme={theme}>
            <GlobalStyle />
            <Header />
            <Container>
                <Grid>
                    <Col>
                        <Card>
                            <H3>Список задач</H3>
                            <SortBar />
                            <TaskList />
                            <Pagination />
                        </Card>
                    </Col>
                    <Col>
                        <CreateTaskForm />
                    </Col>
                </Grid>
            </Container>
            <LoginModal />
        </ThemeProvider>
    );
}

import styled from 'styled-components';
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: ${({ theme }) => theme.spacing(4)};
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;
const Col = styled.div``;
const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing(4)};
  box-shadow: ${({ theme }) => theme.shadow.card};
`;
const H3 = styled.h3` margin: 0 0 ${({ theme }) => theme.spacing(3)}; `;
