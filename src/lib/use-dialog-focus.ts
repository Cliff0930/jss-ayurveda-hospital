'use client';

import { useEffect, useRef } from 'react';

/**
 * Keyboard behaviour every modal needs: focus moves in when it opens, Tab stays
 * inside, and closing hands focus back to whatever opened it.
 */
export function useDialogFocus<T extends HTMLElement>(open: boolean) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;

    const opener = document.activeElement as HTMLElement | null;
    const focusable = () => [
      ...dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), video[controls], iframe, [tabindex="0"]',
      ),
    ];

    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) return;

      // Moved by hand rather than only at the ends: Safari skips links when tabbing.
      const index = items.indexOf(document.activeElement as HTMLElement);
      const next = event.shiftKey ? (index <= 0 ? items.length - 1 : index - 1) : (index + 1) % items.length;
      event.preventDefault();
      items[next].focus();
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open]);

  return ref;
}
