'use client';

import { useEffect, useState } from 'react';

export function useCycleIndex(count, intervalMs = 3000, enabled = true) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!enabled || count <= 1) return;

    let timer;
    function syncTimer() {
      window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(() => {
        setIndex((current) => (current + 1) % count);
      }, intervalMs);
    }

    syncTimer();
    document.addEventListener('visibilitychange', syncTimer);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', syncTimer);
    };
  }, [count, intervalMs, enabled]);

  if (!enabled || count <= 1) return 0;
  return index % count;
}
