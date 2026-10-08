import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  gap: 24px;
  align-items: center;
  padding: 14px 28px;
  background: var(--bg-surface, #161b22);
  border-bottom: 1px solid var(--border, #30363d);
  backdrop-filter: blur(6px);
`;

export const Brand = styled.span`
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--accent-light, #818cf8);
  margin-right: 12px;
`;

export const StyledLink = styled(NavLink)`
  color: var(--text-secondary, #8b949e);
  text-decoration: none;
  font-size: 14px;
  padding: 6px 10px;
  border-radius: 6px;
  transition:
    background 0.15s,
    color 0.15s;

  &:hover {
    color: var(--text-primary, #e6edf3);
    background: var(--bg-elevated, #1c2128);
  }

  &.active {
    color: #fff;
    background: var(--accent, #6366f1);
  }
`;
