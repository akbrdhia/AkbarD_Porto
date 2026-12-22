import { useEffect, useRef, useState } from 'react';

// Dev-only hold so the loading shimmer is actually visible on localhost.
const MIN_VISIBLE_MS = import.meta.env.DEV ? 800 : 0;

export const useImageLoading = (src) => {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const startedAtRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    startedAtRef.current = performance.now();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [src]);

  const loaded = Boolean(src) && loadedSrc === src;
  const failed = Boolean(src) && failedSrc === src;

  const onLoad = () => {
    if (!src) return;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const elapsed = startedAtRef.current ? performance.now() - startedAtRef.current : MIN_VISIBLE_MS;
    const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
    if (wait === 0) {
      setLoadedSrc(src);
      return;
    }
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setLoadedSrc(src);
    }, wait);
  };

  const onError = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setFailedSrc(src);
  };

  return { loaded, failed, onLoad, onError };
};
