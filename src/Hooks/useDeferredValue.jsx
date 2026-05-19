import React, { useState, useDeferredValue, memo } from 'react';
import PropTypes from 'prop-types';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[User types fast] --> B[query updates NOW]
    B --> C[deferredQuery lags behind]
    C --> D[Expensive list re-renders]
    B --> E[Input stays fast]`;

const ITEMS = Array.from({ length: 500 }, (_, i) => `Item ${i + 1}`);

// memo предотвращает лишние рендеры, если list не изменился
const SlowList = memo(function SlowList({ query }) {
  const filtered = ITEMS.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ul
      style={{
        maxHeight: '150px',
        overflowY: 'auto',
        margin: 0,
        padding: '0 16px',
      }}
    >
      {filtered.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
});

SlowList.propTypes = {
  query: PropTypes.string.isRequired,
};

// Инпут обновляется мгновенно, список — с задержкой через useDeferredValue
export default function UseDeferredValue() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  // Если значения не совпадают — идёт отложенный рендер
  const isStale = query !== deferredQuery;

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useDeferredValue</h1>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search 500 items..."
      />
      <p>
        Input: <strong>{query}</strong> | Deferred:{' '}
        <strong>{deferredQuery}</strong>
      </p>
      <div style={{ opacity: isStale ? 0.5 : 1, transition: 'opacity 0.2s' }}>
        <SlowList query={deferredQuery} />
      </div>
    </div>
  );
}

/*
useDeferredValue принимает значение и возвращает его отложенную копию.
React сначала рендерит с предыдущим значением, затем в фоне обновляет с новым.
Разница с useTransition: useTransition оборачивает вызов setState,
useDeferredValue — оборачивает уже полученное значение (удобно, если setState чужой).
Используй вместе с memo, иначе отложенный рендер не даст эффекта.
*/
