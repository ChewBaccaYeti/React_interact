import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from '../Header/Header';
import HooksProvider from '../Hooks/Provider/hooksProvider';
import ExamplesPage from '../Examples/ExamplesPage';
import Phonebook from 'Components/Phonebook/Phonebook';
import ImageFinder from 'Components/ImageFinder/ImageFinder';
import Feedback from 'Components/Feedback/Feedback';
import Container from 'Container/Container.styled';
import { GlobalStyle } from 'utils/GlobalStyle';
import HooksPlayground from '../Hooks/Playground/PlaygroundPage';

// App — функциональный, тонкий. Регистрирует маршруты и глобальный layout.
// Hooks — главная; остальное — отдельные роуты. ToastContainer глобальный —
// им пользуются и Pokemon demo, и возможные будущие экраны.

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <Routes>
        <Route path="/" element={<HooksProvider />} />
        <Route path="/hooks-playground" element={<HooksPlayground />} />
        <Route path="/examples" element={<ExamplesPage />} />
        <Route
          path="/phonebook"
          element={
            <Container>
              <Phonebook />
            </Container>
          }
        />
        <Route path="/image-finder" element={<ImageFinder />} />
        <Route
          path="/feedback"
          element={
            <Container>
              <Feedback />
            </Container>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={4000} theme="dark" />
    </>
  );
}
