import React from 'react';
import MermaidChart from 'utils/MermaidChart';
import useToggle from 'shared/hooks/useToggle';
import useLocalStorage from 'shared/hooks/useLocalStorage';
import usePrevious from 'shared/hooks/usePrevious';
import useDebounce from 'shared/hooks/useDebounce';
import useMediaQuery from 'shared/hooks/useMediaQuery';

const chart = `flowchart TD
    A[Custom hook = function starting with 'use'] --> B[Composes built-in hooks]
    B --> C[Encapsulates reusable logic]
    C --> D[useToggle]
    C --> E[useLocalStorage]
    C --> F[usePrevious]
    C --> G[useDebounce]
    C --> H[useMediaQuery]`;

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
        <button onClick={toggleDark}>
          Mode: {dark ? '🌙 dark' : '☀️ light'}
        </button>
      </section>

      <section>
        <h2>useLocalStorage + useDebounce + usePrevious</h2>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Type your name (persists on reload)"
        />
        <p>
          Stored & debounced (500ms): <strong>{debouncedName || '—'}</strong>
        </p>
        <p>
          Previous value: <strong>{prevName ?? '—'}</strong>
        </p>
      </section>

      <section>
        <h2>useMediaQuery</h2>
        <p>
          Viewport ≥ 768px: <strong>{isWide ? 'yes' : 'no'}</strong> (resize me)
        </p>
      </section>
    </div>
  );
}

/*
Кастомный хук — функция, имя которой начинается с "use" и которая вызывает
другие хуки. Главный способ переиспользовать stateful-логику между компонентами
(вместо HOC/render-props).
Правила хуков действуют и здесь: вызывать только на верхнем уровне, только из
React-функций. Кастомные хуки НЕ делят состояние - каждый вызов создаёт
изолированный экземпляр (общее состояние - Context или внешний стор +
useSyncExternalStore).
Реализации лежат в src/shared/hooks/ - здесь только демонстрация.
*/
