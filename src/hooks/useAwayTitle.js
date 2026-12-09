import { useEffect } from 'react';

export function useAwayTitle(activeTitle, awayTitle) {
  useEffect(() => {
    document.title = activeTitle;

    const update = () => {
      document.title = document.hidden ? awayTitle : activeTitle;
    };

    document.addEventListener('visibilitychange', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
    };
  }, [activeTitle, awayTitle]);
}
