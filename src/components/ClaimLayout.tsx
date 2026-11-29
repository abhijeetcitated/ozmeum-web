import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ClaimProvider } from './claim/ClaimContext';

/** Wraps marketing + prospect routes (never /embed) with the claim modal. */
export default function ClaimLayout() {
  const { pathname, hash, key } = useLocation();

  // New page → top. "/#faq" → scroll to that section, waiting for lazy pages to render it.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let raf = 0;
    let tries = 0;
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else if (tries++ < 120) raf = requestAnimationFrame(find);
    };
    find();
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, key]);

  return (
    <ClaimProvider>
      <Outlet />
    </ClaimProvider>
  );
}
