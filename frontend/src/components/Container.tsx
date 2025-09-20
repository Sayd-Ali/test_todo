import { PropsWithChildren } from 'react';
import styled from 'styled-components';

export default function Container({ children }: PropsWithChildren) {
    return <Wrap>{children}</Wrap>;
}

const Wrap = styled.div`
  max-width: ${({ theme }) => theme.layout.container};
  margin: ${p => p.theme.spacing(6)} auto;
  padding: 0 ${p => p.theme.spacing(4)};
`;
