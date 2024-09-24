import React, { createContext, useContext, useState } from 'react';
import PropTypes from 'prop-types'

// Создаем контекст с начальным значением
const ThemeContext = createContext('light');

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Используем useContext для получения текущей темы и функции переключения
function ThemeTogglerButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const style = {
    background: theme === 'light' ? '#fff' : '#333',
    color: theme === 'light' ? '#000' : '#fff'
  }

  return (
    <button onClick={toggleTheme} style={style}>
      Toggle Theme
    </button>
  );
}


function UseContext() {
  return (
    <ThemeProvider>
      <h1>Welcome to the Themed UseContext!</h1>
      <>
        <ThemeTogglerButton />
      </>
    </ThemeProvider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default UseContext;

/*
useContext принимает объект контекста (созданный с помощью createContext) и возвращает текущее значение контекста для ближайшего соответствующего провайдера выше в дереве компонентов.
Компоненты, использующие useContext, будут перерендериваться при изменении значения контекста.
Контексты полезны для глобальных данных, которые должны быть доступны в разных частях приложения, таких как тема, текущий пользователь или настройки.
*/
