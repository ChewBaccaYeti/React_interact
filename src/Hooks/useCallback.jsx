import React, { useState, useCallback, useRef } from 'react';
import PropTypes from 'prop-types';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[Parent re-renders] --> B{useCallback deps changed?}
    B -->|No - same ref| C[memo child skips re-render]
    B -->|Yes - new ref| D[memo child re-renders]`;

// memo перерисовывает только если props изменились
const ActionButton = React.memo(function ActionButton({ onClick, label }) {
  const renders = useRef(0);
  renders.current++;
  return (
    <button onClick={onClick} style={{ display: 'block', margin: '4px 0' }}>
      {label} — re-renders: {renders.current}
    </button>
  );
});

ActionButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  label: PropTypes.string.isRequired,
};

export default function UseCallback() {
  const [count, setCount] = useState(0);

  // Новая ссылка каждый рендер — memo не помогает
  const withoutCallback = () => { };

  // Та же ссылка между рендерами — memo работает!
  const withCallback = useCallback(() => { }, []);

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useCallback</h1>
      <button onClick={() => setCount(c => c + 1)}>
        Re-render parent (count: {count})
      </button>
      <p>Нажми кнопку и следи за счётчиком перерисовок:</p>
      <ActionButton onClick={withoutCallback} label="Без useCallback" />
      <ActionButton onClick={withCallback} label="С useCallback" />
    </div>
  );
}

/*
useCallback возвращает стабильную ссылку на функцию между рендерами.
Без него при каждом ре-рендере родителя создаётся новая ссылка,
и дочерний компонент в React.memo всё равно перерисовывается.
С useCallback — ссылка стабильна, memo работает как ожидается.
*/
