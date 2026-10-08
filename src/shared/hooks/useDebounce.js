import { useState, useEffect } from 'react';

// Возвращает значение с задержкой на delay мс.
// Таймер сбрасывается при каждом новом value — классический debounce.
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
