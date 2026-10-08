import { useState, useCallback } from 'react';

// Булев флаг + стабильный переключатель. useCallback — чтобы ссылка на toggle
// не менялась между рендерами (важно если передаём в memo-компоненты).
export default function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn(prev => !prev), []);
  return [on, toggle];
}
