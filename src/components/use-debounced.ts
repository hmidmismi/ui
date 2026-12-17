import { useEffect, useState } from 'react';

/**
 * A value that follows another after it has stopped changing for a moment, so a search does not run on every keystroke.
 *
 * @param value - the live value.
 * @param delayMs - how long it must stay unchanged.
 * @returns the settled value.
 */
export function useDebounced<T>(value: T, delayMs: number): T {
  const [settled, setSettled] = useState(() => value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(() => value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return settled;
}
