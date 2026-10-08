import React from 'react';
import PropTypes from 'prop-types';
import { TfiReload } from 'react-icons/tfi';

// Пока запрос в полёте — показываем крутящийся спиннер + имя которое ищем.
// Без доп. картинки: иконка из react-icons + CSS keyframes из index.css (icon-spin).

export default function PendingView({ pokemonName }) {
  return (
    <div
      role="alert"
      style={{ display: 'flex', alignItems: 'center', fontSize: 20 }}
    >
      <TfiReload size={28} className="icon-spin" style={{ marginRight: 10 }} />
      Loading <strong style={{ marginLeft: 6 }}>{pokemonName}</strong>...
    </div>
  );
}

PendingView.propTypes = {
  pokemonName: PropTypes.string.isRequired,
};
