import { useEffect } from 'react';

/** Keep the browser tab title in step with the active route. */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
