import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart TD
    A[React updates DOM] --> B[useLayoutEffect runs]
    B --> C[Measure or fix layout]
    C --> D[Browser draws pixels]
    D --> E[useEffect runs after]`;

// Демонстрация разницы между useEffect и useLayoutEffect
function PositionTracker() {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const boxRef = useRef(null);

  // useLayoutEffect срабатывает до отрисовки браузером — позиция всегда актуальная
  useLayoutEffect(() => {
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      setPosition({ top: Math.round(rect.top), left: Math.round(rect.left) });
    }
  }, []);

  return (
    <div>
      <h2>DOM Position (useLayoutEffect)</h2>
      <div
        ref={boxRef}
        style={{ padding: '10px', background: '#eef', display: 'inline-block' }}
      >
        Measured box
      </div>
      <p>
        Top: {position.top}px, Left: {position.left}px
      </p>
    </div>
  );
}

// Мигание при useEffect — состояние обновляется уже после отрисовки
function FlashComparison() {
  const [width, setWidth] = useState(0);
  const [widthLayout, setWidthLayout] = useState(0);
  const effectRef = useRef(null);
  const layoutRef = useRef(null);

  useEffect(() => {
    if (effectRef.current) {
      setWidth(Math.round(effectRef.current.offsetWidth));
    }
  }, []);

  useLayoutEffect(() => {
    if (layoutRef.current) {
      setWidthLayout(Math.round(layoutRef.current.offsetWidth));
    }
  }, []);

  return (
    <div>
      <h2>Width Measurement</h2>
      <div ref={effectRef} style={{ background: '#ffd', padding: '8px' }}>
        useEffect width: {width}px
      </div>
      <div
        ref={layoutRef}
        style={{ background: '#dfd', padding: '8px', marginTop: '8px' }}
      >
        useLayoutEffect width: {widthLayout}px
      </div>
    </div>
  );
}

export default function UseLayoutEffect() {
  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useLayoutEffect</h1>
      <PositionTracker />
      <FlashComparison />
    </div>
  );
}

/*
useLayoutEffect работает так же, как useEffect, но срабатывает синхронно после всех изменений DOM,
но до того, как браузер успеет перерисовать экран.
Используй его, когда нужно измерить DOM или синхронно изменить layout перед отрисовкой,
чтобы избежать визуального "мигания" (flicker).
В большинстве случаев useEffect достаточно — useLayoutEffect только когда нужны точные размеры DOM.
*/
