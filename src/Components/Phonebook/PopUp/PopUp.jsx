import React from 'react';
import PropTypes from 'prop-types';
import css from './PopUp.module.css';

// Простое модальное окно поверх контента. Используется для алерта о дубликате.
// Оставлено на CSS Modules — наглядная демонстрация, что в проекте уживается
// несколько систем стилей (styled-components / Tailwind / CSS Modules).

const PopUp = ({ message, onClose }) => (
  <div className={css['alert-popup']}>
    <div className={css['alert-content']}>
      <p>{message}</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

PopUp.propTypes = {
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default PopUp;
