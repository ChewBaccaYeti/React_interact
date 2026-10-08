import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import App from './App/App';
import './index.css';

export const theme = {
  black: 'black',
  white: 'white',
  accent: 'aqua',
};

// basename=PUBLIC_URL нужен для gh-pages деплоя под /React/.
// В dev PUBLIC_URL пустой, в проде CRA подставит homepage из package.json.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <ThemeProvider theme={theme}>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
