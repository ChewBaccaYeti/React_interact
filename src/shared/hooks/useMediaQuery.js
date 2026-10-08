import { useState, useEffect } from 'react';

// Подписка на window.matchMedia. Единственный источник правды —
// Tabs.jsx и Hooks/useCustomHooks импортируют отсюда.
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = e => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}
