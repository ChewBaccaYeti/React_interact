import React, { useState, useEffect, useRef } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart TD
    A[useRef creates a box] --> B[box.current = value]
    B --> C{Value changes?}
    C -->|Yes| D[Update box.current]
    D --> E[No screen redraw!]
    B --> F[Or point to a DOM element]
    F --> G[inputRef.current.focus]`;

// Компонент счетчика кликов с использованием useRef
function ClickCounter() {
  const ref = useRef(0); // Хранение количества кликов

  function handleClick() {
    ref.current = ref.current + 1; // Увеличиваем счетчик
    alert('You clicked ' + ref.current + ' times!');
  }

  return (
    <div>
      <h2>Click Counter</h2>
      <button onClick={handleClick}>Click me!</button>
    </div>
  );
}

// Компонент секундомера с использованием useRef и useState
function Stopwatch() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const intervalRef = useRef(null);

  function handleStart() {
    setStartTime(Date.now());
    setNow(Date.now());
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setNow(Date.now());
    }, 10);
  }

  function handleStop() {
    clearInterval(intervalRef.current); // Останавливаем таймер
  }

  let secondsPassed = 0;
  if (startTime != null && now != null) {
    secondsPassed = (now - startTime) / 1000;
  }

  return (
    <div>
      <h2>Stopwatch</h2>
      <h3>Time passed: {secondsPassed.toFixed(3)} seconds</h3>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}

// Компонент текстового инпута с автофокусом
function TextInputWithFocusButton() {
  const inputEl = useRef(null); // Ссылка на input элемент

  const onButtonClick = () => {
    inputEl.current.focus(); // Устанавливаем фокус на input
  };

  return (
    <div>
      <h2>Text Input Focus</h2>
      <input ref={inputEl} type="text" placeholder="Focus me!" />
      <button onClick={onButtonClick}>Focus the input</button>
    </div>
  );
}

// Компонент таймера с использованием useRef
function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(prevCount => prevCount + 1);
    }, 1000);

    return () => clearInterval(intervalRef.current); // Очищаем таймер при размонтировании
  }, []);

  return <h2>Timer: {count} seconds</h2>;
}

// Главный компонент, который собирает все другие компоненты
export default function UseRefExample() {
  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useRef Examples</h1>
      <ClickCounter />
      <Stopwatch />
      <TextInputWithFocusButton />
      <Timer />
    </div>
  );
}

/*
useRef возвращает объект с единственным свойством current, которое можно изменять.
Изменение current не приводит к повторному рендерингу компонента.
useRef обычно используется для хранения ссылки на DOM-элемент или любых изменяемых значений, которые должны сохраняться между рендерами.
*/
