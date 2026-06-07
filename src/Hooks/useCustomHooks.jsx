import React, { useState, useEffect, useRef, useCallback } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart TD
    A[Custom hook = function starting with 'use'] --> B[Composes built-in hooks]
    B --> C[Encapsulates reusable logic]
    C --> D[useToggle]
    C --> E[useLocalStorage]
    C --> F[usePrevious]
    C --> G[useDebounce]
    C --> H[useMediaQuery]`;

// --- 1. useToggle: булево состояние + стабильный переключатель ---
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn(prev => !prev), []);
  return [on, toggle];
}

// --- 2. useLocalStorage: useState, синхронизированный с localStorage ---
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue; // повреждённый JSON / приватный режим
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* квота переполнена — игнорируем в демо */
    }
  }, [key, value]);

  return [value, setValue];
}

// --- 3. usePrevious: значение с предыдущего рендера ---
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value; // обновляется ПОСЛЕ рендера, поэтому возвращаем старое
  }, [value]);
  return ref.current;
}

// --- 4. useDebounce: значение, отложенное на delay мс ---
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // сбрасываем таймер при новом вводе
  }, [value, delay]);
  return debounced;
}

// --- 5. useMediaQuery: подписка на CSS media query (вынесено из Tabs.jsx) ---
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = e => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
}

export default function UseCustomHooks() {
  const [dark, toggleDark] = useToggle(false);
  const [name, setName] = useLocalStorage('customHooks:name', '');
  const debouncedName = useDebounce(name, 500);
  const prevName = usePrevious(name);
  const isWide = useMediaQuery('(min-width: 768px)');

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>Custom Hooks</h1>

      <section>
        <h2>useToggle</h2>
        <button onClick={toggleDark}>Mode: {dark ? '🌙 dark' : '☀️ light'}</button>
      </section>

      <section>
        <h2>useLocalStorage + useDebounce + usePrevious</h2>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Type your name (persists on reload)"
        />
        <p>Stored & debounced (500ms): <strong>{debouncedName || '—'}</strong></p>
        <p>Previous value: <strong>{prevName ?? '—'}</strong></p>
      </section>

      <section>
        <h2>useMediaQuery</h2>
        <p>Viewport ≥ 768px: <strong>{isWide ? 'yes' : 'no'}</strong> (resize me)</p>
      </section>
    </div>
  );
}

/*
Кастомный хук — это функция, имя которой начинается с "use" и которая
вызывает другие хуки. Это главный способ переиспользовать логику с состоянием
между компонентами (вместо HOC/render-props).
Правила хуков действуют и здесь: вызывать только на верхнем уровне, только из
React-функций. Кастомные хуки НЕ делят состояние между компонентами — каждый
вызов создаёт изолированный экземпляр (для общего состояния нужен Context или
внешний стор + useSyncExternalStore).
Здесь: useToggle, useLocalStorage, usePrevious, useDebounce, useMediaQuery —
маленькие, тестируемые, композируемые кирпичики.
*/
