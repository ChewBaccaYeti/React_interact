import styled from 'styled-components';

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.65);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1200;
`;

export const Content = styled.div`
  min-height: 200px;
  max-width: 600px;
  width: calc(100vw - 48px);
  padding: 24px;
  background-color: #fff;
  color: #111;
  border-radius: 6px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
`;
