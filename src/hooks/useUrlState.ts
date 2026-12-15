import { useCallback, useEffect, useRef, useState } from 'react';

function getSearchParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(key);
}

export function useUrlState<T extends string | number | null>(
  key: string,
  defaultValue: T,
): [T, (v: T) => void] {
  // Stable ref so the setter and popstate handler never capture a stale defaultValue.
  // We initialise with the first value and sync in an effect so the write never happens
  // during the render phase (which triggers the lint warning).
  const defaultRef = useRef(defaultValue);
  useEffect(() => {
    defaultRef.current = defaultValue;
  });

  const [value, setLocalValue] = useState<T>(() => {
    const raw = getSearchParam(key);
    if (raw === null) return defaultValue;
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
      if (v === null || v === defaultRef.current || v === '') {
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
    [key],
  );

  useEffect(() => {
    const handler = () => {
      const def = defaultRef.current;
      const raw = getSearchParam(key);
      if (raw === null) {
        setLocalValue(def);
      } else if (typeof def === 'number') {
        const n = parseFloat(raw);
        setLocalValue((isNaN(n) ? def : n) as T);
      } else {
        setLocalValue(raw as T);
      }
    };
    window.addEventListener('popstate', handler);
    return () => window.removeEventListener('popstate', handler);
  }, [key]);

  return [value, setValue];
}
