import React, { useState } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[Click button] --> B[setMood called]
    B --> C[React saves new mood]
    C --> D[Screen redraws]
    D --> E[You see new emoji!]`;

function UseState() {
  const moods = ['😊', '😢', '😐'];
  const [mood, setMood] = useState(moods[0]); // По умолчанию счастливый

  const changeMood = () => {
    // Цикл по массиву настроений
    const currentMood = moods.indexOf(mood); // Находим индекс текущего настроения
    const nextMood = (currentMood + 1) % moods.length; // Переход к следующему элементу массива
    setMood(moods[nextMood]); // Обновляем состояние настроения
  };

  return (
    <>
      <MermaidChart chart={chart} />
      <h1>useState</h1>
      <h2>Текущее настроение: {mood}</h2>
      <button onClick={changeMood}>Сменить настроение</button>
    </>
  );
}

export default UseState;
