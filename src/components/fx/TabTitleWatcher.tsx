'use client';

import { useEffect } from 'react';

export function TabTitleWatcher() {
  useEffect(() => {
    const originalTitle = document.title;

    const onVisibility = () => {
      if (document.hidden) {
        document.title = 'Still here. — tobenoticed';
      } else {
        document.title = originalTitle;
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.title = originalTitle;
    };
  }, []);

  return null;
}
