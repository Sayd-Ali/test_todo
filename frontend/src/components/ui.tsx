import styled, { css } from 'styled-components';

export const Button = styled.button<{ $variant?: 'solid'|'ghost' }>`
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => `${theme.spacing(2)} ${theme.spacing(3)}`};
  cursor: pointer;
  ${({ theme, $variant = 'solid' }) => $variant === 'solid' ? css`
    background: ${theme.colors.primary}; color: #fff;
    &:hover { filter: brightness(1.05); }
  ` : css`
    background: transparent; color: ${theme.colors.text};
    border-color: ${theme.colors.border};
    &:hover { background: rgba(255,255,255,.03); }
  `}
  &:disabled { opacity: .6; cursor: not-allowed; }
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing(4)};
`;

export const Field = styled.label`
  display: block; 
  margin-bottom: ${({ theme }) => theme.spacing(3)};
  > span { display:block; margin-bottom: ${({ theme }) => theme.spacing(1)}; 
    color: ${({ theme }) => theme.colors.muted}; 
    font-size: 14px; }
`;

export const Input = styled.input`
  width: 100%; background: #0f1116;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export const Textarea = styled.textarea`
  width: 100%; background: #0f1116;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing(2)};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export const ErrorText = styled.div`
  color: #ffb4b4; 
  font-size: 12px; 
  margin-top: ${({ theme }) => theme.spacing(1)};
`;

export const Badge = styled.span<{ $ok?: boolean }>`
  display: inline-block;
  padding: 2px 8px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ $ok }) => $ok ? '#173a24' : '#2b2f39'};
  color: ${({ $ok }) => $ok ? '#a7f3d0' : '#cdd3df'};
  font-size: 12px;
`;
