import React, { Component } from 'react';
import { ToastContainer } from 'react-toastify';
import Feedback from 'Components/Feedback/Feedback';
import Phonebook from 'Components/Phonebook/Phonebook';
import ImageFinder from 'Components/ImageFinder/ImageFinder';
import UseCallback from 'Hooks/useCallback';
import UseContext from 'Hooks/useContext'
import UseEffect from 'Hooks/useEffect';
import UseMemo from 'Hooks/useMemo';
import UseReducer from 'Hooks/useReducer';
import UseRef from 'Hooks/useRef';
import UseState from 'Hooks/useState';
import UseTransition from 'Hooks/useTransition';
import Primitive from 'props/Primitive';
import Object from 'props/Object';
import Array from 'props/Array';
import Function from 'props/Function';
import Container from 'Container/Container.styled';
import ErrorBoundary from 'utils/ErrorBoundary';
import { GlobalStyle } from 'utils/GlobalStyle';
import styles from './App.module.css'; // module.css

class App extends Component {
// Стейт в классовом компоненте, для передачи пропсов
  state = {
    message: "Hello from the parent class component!",
    user: {
      name: "John Doe",
      age: 28,
      email: "john.doe@example.com"
    },
    items: ['Item 0', 'Item 1', 'Item 2']
  };

  // Метод для передачи как пропса
  handleClick = () => {
    alert("Button clicked from the parent class component!");
  };

  render() {
    // Деструктуризация объекта из состояния для передачи пропсов
    const { message, user, items } = this.state;
    return (
      <>
      <div className={styles.container}>
        <h1 className={styles.title}>Hello, CSS Modules!</h1>
      </div>
        {' '}
        <ErrorBoundary/>
        <GlobalStyle />
        <Container>
          <Feedback />
          <Phonebook />
        </Container>
        <ImageFinder />

        {/* Hooks practice */}
        <Container>
          <UseCallback />
          <UseContext />
          <UseEffect/>
          <UseMemo />
          <UseReducer />
          <UseRef />
          <UseState/>
          <UseTransition/>
        </Container>

        {/* props practice */}
        <Container>
          <Primitive message={message}/>
          <Object user={user}/>
          <Array items={items}/>
          <Function onClick={this.handleClick}/>
        </Container>
        <ToastContainer />
      </>
    );
  }
}

export default App;
