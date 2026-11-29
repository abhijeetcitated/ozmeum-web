import { useEffect } from 'react';
import { SITE } from '../config';

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] };
  }
}

/**
 * Loads Microsoft Clarity — MARKETING PAGES ONLY (/, /about, /privacy, /terms).
 * Never call this from /embed/* or /p/*: the privacy policy promises those stay
 * free of analytics and cookies. Does nothing until VITE_CLARITY_ID is set.
 */
export function useClarity() {
  useEffect(() => {
    const id = SITE.clarityId;
    if (!id || window.clarity || !/^[a-z0-9]+$/i.test(id)) return;
    const q: unknown[][] = [];
    const fn = ((...args: unknown[]) => {
      q.push(args);
    }) as NonNullable<Window['clarity']>;
    fn.q = q;
    window.clarity = fn;
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${id}`;
    document.head.appendChild(s);
  }, []);
}
