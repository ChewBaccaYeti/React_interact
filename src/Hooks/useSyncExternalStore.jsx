import React, { useSyncExternalStore } from 'react';
import MermaidChart from 'utils/MermaidChart';
import PropTypes from 'prop-types';

const chart = `flowchart LR
    A[External store] -->|subscribe| B[useSyncExternalStore]
    B --> C[getSnapshot reads value]
    A -->|store changes| D[emit to listeners]
    D --> E[React re-renders component]`;

// --- Внешнее хранилище вне React (можно держать в отдельном модуле) ---
let count = 0;
const listeners = new Set();

const counterStore = {
  // subscribe получает callback и обязан вернуть функцию отписки
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  // getSnapshot должен возвращать иммутабельное значение (примитив или
  // стабильную ссылку), иначе React уйдёт в бесконечный ре-рендер
  getSnapshot() {
    return count;
  },
  increment() {
    count += 1;
    listeners.forEach(l => l()); // уведомляем всех подписчиков
  },
  reset() {
    count = 0;
    listeners.forEach(l => l());
  },
};

// Любой компонент читает то же хранилище — состояние общее, без Context/Redux
function CounterReader({ label }) {
  const value = useSyncExternalStore(
    counterStore.subscribe,
    counterStore.getSnapshot
  );
  return (
    <p>
      {label}: <strong>{value}</strong>
    </p>
  );
}
CounterReader.propTypes = { label: PropTypes.string.isRequired };

// Подписка на браузерный API (online/offline) — типичный кейс хука
function useOnlineStatus() {
  return useSyncExternalStore(
    callback => {
      window.addEventListener('online', callback);
      window.addEventListener('offline', callback);
      return () => {
        window.removeEventListener('online', callback);
        window.removeEventListener('offline', callback);
      };
    },
    () => navigator.onLine, // getSnapshot (клиент)
    () => true // getServerSnapshot (SSR — считаем онлайн)
  );
}

export default function UseSyncExternalStore() {
  const isOnline = useOnlineStatus();

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useSyncExternalStore</h1>

      <h2>Shared external counter</h2>
      <CounterReader label="Reader A" />
      <CounterReader label="Reader B" />
      <button onClick={() => counterStore.increment()}>Increment store</button>
      <button onClick={() => counterStore.reset()}>Reset</button>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
        Both readers subscribe to the same store outside React — one button
        updates both, no Context or props.
      </p>

      <h2>Browser API subscription</h2>
      <p>Network: {isOnline ? '🟢 Online' : '🔴 Offline'}</p>
    </div>
  );
}

Object.propTypes = {
  labe: PropTypes.string,
};

/*
useSyncExternalStore подписывает компонент на хранилище ВНЕ React
(Redux, Zustand, браузерные API, любой свой стор).
Аргументы: subscribe(callback) → unsubscribe, getSnapshot() → значение,
и необязательный getServerSnapshot() для SSR.
getSnapshot обязан возвращать стабильное значение между вызовами, если данные
не менялись — иначе бесконечный цикл рендеров.
Гарантирует, что React видит согласованное значение даже при конкурентном рендере.
*/
