import { useCallback, useEffect, useState } from 'react';

function getSearchParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(key);
}

export function useUrlState<T extends string | number | null>(
  key: string,
  defaultValue: T,
): [T, (v: T) => void] {
  const [value, setLocalValue] = useState<T>(() => {
    const raw = getSearchParam(key);
    if (raw === null) return defaultValue;
    // If defaultValue is null but T could be a number (e.g. selectedZ), try parsing as int
    if (defaultValue === null) {
      const n = parseInt(raw, 10);
      return (isNaN(n) ? defaultValue : n) as T;
    }
    if (typeof defaultValue === 'number') {
      const n = parseFloat(raw);
      return (isNaN(n) ? defaultValue : n) as T;
    }
    return raw as T;
  });

  const setValue = useCallback(
    (v: T) => {
      setLocalValue(v);
      const params = new URLSearchParams(window.location.search);
      if (v === null || v === defaultValue || v === '') {
        params.delete(key);
      } else {
        params.set(key, String(v));
      }
      const newSearch = params.toString();
      window.history.replaceState(
        null,
        '',
        newSearch ? `?${newSearch}` : window.location.pathname,
      );
    },
    [key, defaultValue],
  );

  useEffect(() => {
    const handler = () => {
      const raw = getSearchParam(key);
      if (raw === null) {
        setLocalValue(defaultValue);
      } else if (typeof defaultValue === 'number') {
        const n = parseFloat(raw);
        setLocalValue((isNaN(n) ? defaultValue : n) as T);
      } else {
        setLocalValue(raw as T);
      }
    };
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, [key, defaultValue]);

  return [value, setValue];
}
