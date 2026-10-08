import { useState, useEffect, useCallback } from 'react';
import api from 'API/images-api';
import scrollOnLoad from 'utils/ScrollOnLoad';

// Инкапсулирует всю машинерию поиска картинок: запрос, пагинация,
// флаги загрузки и ошибки, автоскролл при подгрузке. Компонент получает
// готовый интерфейс: images, isLoading, error, search(), loadMore().

const INITIAL = { images: [], query: '', page: 1 };

export default function useImageSearch() {
  const [{ images, query, page }, setState] = useState(INITIAL);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPage = useCallback(async (q, p) => {
    setIsLoading(true);
    try {
      const response = await api(q, p);
      if (!Array.isArray(response.hits)) {
        setError('Oops! Something went wrong, fella! :)');
        return;
      }
      setState(prev => ({
        query: q,
        page: p + 1,
        images: p === 1 ? response.hits : [...prev.images, ...response.hits],
      }));
      setError(null);
      if (p !== 1) scrollOnLoad();
    } catch (err) {
      setError('Oops! Something went wrong, fella! :)');
      // eslint-disable-next-line no-console
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Первый пустой запрос — чтобы demo-страница сразу что-то показывала.
    fetchPage('', 1);
  }, [fetchPage]);

  const search = useCallback(
    nextQuery => {
      setState({ images: [], query: nextQuery, page: 1 });
      fetchPage(nextQuery, 1);
    },
    [fetchPage]
  );

  const loadMore = useCallback(
    () => fetchPage(query, page),
    [fetchPage, query, page]
  );

  return { images, isLoading, error, search, loadMore };
}
