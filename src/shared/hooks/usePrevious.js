import { useRef, useEffect } from 'react';

// Возвращает значение из предыдущего рендера.
// Эффект пишет ref.current ПОСЛЕ рендера, поэтому возвращаем ещё старое.
export default function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
