import React from 'react';
import { Nav, Brand, StyledLink } from './Header.styled';

// Шапка приложения. NavLink из react-router-dom автоматически получает класс
// "active" на совпавшем маршруте — отсюда и styled &.active селектор.

const links = [
  { to: '/', label: 'Hooks', end: true },
  { to: '/examples', label: 'Examples' },
  { to: '/phonebook', label: 'Phonebook' },
  { to: '/image-finder', label: 'ImageFinder' },
  { to: '/feedback', label: 'Feedback' },
];

export default function Header() {
  return (
    <Nav>
      <Brand>React Sandbox</Brand>
      {links.map(({ to, label, end }) => (
        <StyledLink key={to} to={to} end={end}>
          {label}
        </StyledLink>
      ))}
    </Nav>
  );
}
