import { useState, useEffect } from 'react';

// useState, зеркалирующий значение в localStorage по ключу.
// Ленивый initializer читает хранилище один раз; useEffect синхронизирует запись.
// try/catch на оба конца: приватный режим, повреждённый JSON, переполненная квота.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* квота переполнена — в демо игнорируем */
    }
  }, [key, value]);

  return [value, setValue];
}
