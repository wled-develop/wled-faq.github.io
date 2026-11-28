import { useEffect, useRef } from 'react';

/**
 * After client-side navigation the focus moves to the new page heading, so screen readers announce
 * it (A-03). Called once in the page route, which stays mounted across all page kinds (N-09).
 */
export function useFocusHeading(path: string) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const h = document.querySelector<HTMLElement>('main h1') ?? document.querySelector<HTMLElement>('h1');
    if (!h) return;
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }, [path]);
}
