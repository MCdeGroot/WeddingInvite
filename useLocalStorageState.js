import { useEffect, useRef, useState } from 'react';

// SSR-safe persisted state for Next.js:
// - First render (server + client hydration) always uses `initialValue`, so the
//   server HTML and the first client render match — no hydration mismatch.
// - After mount we read the saved value from localStorage and apply it.
// - We only start writing back once the initial load has happened, so we never
//   clobber a saved value with the default on first paint.
export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) setValue(JSON.parse(saved));
    } catch {
      // localStorage unavailable — keep the default.
    }
    loaded.current = true;
  }, [key]);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore (private mode, quota, etc.)
    }
  }, [key, value]);

  return [value, setValue];
}
