import React, { Component } from 'react';

import Phonebook from 'Components/Phonebook/Phonebook';
import ImageFinder from 'Components/ImageFinder/ImageFinder';
import Feedback from 'Components/Feedback/Feedback';

import Array from 'props/Array';
import Function from 'props/Function';
import Object from 'props/Object';
import Primitive from 'props/Primitive';

import Container from 'Container/Container.styled';
import styles from './App.module.css'; // module.css
import { GlobalStyle } from 'utils/GlobalStyle';

import { ToastContainer } from 'react-toastify';

import ErrorBoundary from 'utils/ErrorBoundary';
import HooksProvider from '../Hooks/Provider/hooksProvider';

class App extends Component {
  // Стейт в классовом компоненте, для передачи пропсов
  state = {
    message: 'Hello from the parent class component!',
    user: {
      name: 'John Doe',
      age: 28,
      email: 'john.doe@example.com',
    },
    items: ['Item 0', 'Item 1', 'Item 2'],
  };

  // Метод для передачи как пропса
  handleClick = () => {
    alert('Button clicked from the parent class component!');
  };

  render() {
    // Деструктуризация объекта из состояния для передачи пропсов
    const { message, user, items } = this.state;
    return (
      <>
        <div className={styles.container}>
          <h1 className={styles.title}>Hello, CSS Modules, Styled Components, PropTypes, React Hooks and Mermaid Charts!</h1>
        </div>{' '}
        <ErrorBoundary />
        <GlobalStyle />
        <Container>
          <Feedback />
          <Phonebook />
        </Container>
        {/* Hooks practice */}
        <Container>
          <HooksProvider />
        </Container>
        {/* props practice */}
        <Container>
          <Primitive message={message} />
          <Object user={user} />
          <Array items={items} />
          <Function onClick={this.handleClick} />
        </Container>
        <ToastContainer />
        <ImageFinder />
      </>
    );
  }
}

export default App;
