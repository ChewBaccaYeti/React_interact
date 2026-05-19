import styled from 'styled-components';

export const BtnContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  border: 3px solid black;
  border-radius: 20px;
  padding: 14px;
  margin: 16px;

  color: #${() => Math.floor(Math.random() * 16777215).toString(16)};

  &:hover {
    background-color: #${() => Math.floor(Math.random() * 16777215).toString(16)};
    border: 3px solid #${() => Math.floor(Math.random() * 16777215).toString(16)};
  }
`;

export const Button = styled.button`
  border: 3px solid black;
  border-radius: 12px;

  &:hover {
    background-color: #${() => Math.floor(Math.random() * 16777215).toString(16)};
    border: 3px solid #${() => Math.floor(Math.random() * 16777215).toString(16)};
  }
`;

export default Button;
