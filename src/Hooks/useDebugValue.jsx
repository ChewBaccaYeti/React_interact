import React, { useState, useEffect, useDebugValue } from 'react';
import MermaidChart from 'utils/MermaidChart';

const chart = `flowchart LR
    A[Custom hook runs] --> B[useDebugValue label]
    B --> C[React DevTools shows label]
    C --> D[Easier debugging of shared hooks]`;

// Кастомный хук — useDebugValue подписывает его значение в React DevTools.
// Лейбл виден ТОЛЬКО в расширении React DevTools, не на странице.
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // Второй аргумент-форматтер вызывается лениво — только когда DevTools открыт.
  useDebugValue(isOnline, status => (status ? '🟢 Online' : '🔴 Offline'));

  return isOnline;
}

export default function UseDebugValue() {
  const isOnline = useOnlineStatus();

  return (
    <div>
      <MermaidChart chart={chart} />
      <h1>useDebugValue</h1>
      <h2>Network status: {isOnline ? '🟢 Online' : '🔴 Offline'}</h2>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
        Open React DevTools → select this component → the <code>OnlineStatus</code>{' '}
        hook shows a formatted label. Toggle your network (or DevTools offline
        mode) to see it flip.
      </p>
    </div>
  );
}

/*
useDebugValue добавляет метку для кастомного хука в React DevTools.
Используется ТОЛЬКО внутри кастомных хуков (не в компонентах напрямую).
Второй аргумент — необязательный форматтер: вызывается лениво, только когда
DevTools открыт, поэтому в него можно класть «дорогое» форматирование.
На реальный UI и поведение приложения никак не влияет — это инструмент отладки.
*/
