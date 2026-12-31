'use client';

import { useEffect } from 'react';

export function HeadingLinks() {
  useEffect(() => {
    const timers = new WeakMap<HTMLElement, number>();

    const onClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a.heading-anchor');
      if (!anchor) return;

      const id = anchor.getAttribute('href')?.slice(1);
      if (!id) return;

      e.preventDefault();

      const url = `${window.location.origin}${window.location.pathname}${window.location.search}#${id}`;

      // Update the address bar + scroll to the section
      history.replaceState(null, '', `#${id}`);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

      try {
        await navigator.clipboard.writeText(url);
      } catch {
        // Fallback for insecure contexts / older browsers
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      anchor.dataset.copied = 'true';
      window.clearTimeout(timers.get(anchor));
      timers.set(
        anchor,
        window.setTimeout(() => {
          delete anchor.dataset.copied;
        }, 1500),
      );
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
