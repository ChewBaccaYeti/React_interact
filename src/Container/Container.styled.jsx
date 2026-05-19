import styled from 'styled-components';

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;

  margin: 75px auto;
  padding: 40px;
  max-width: 780px;
  gap: 30px;
  border-radius: var(--radius-lg);
  background-color: var(--bg-surface);
  border: 1px solid var(--border);
`;

export default Container;
