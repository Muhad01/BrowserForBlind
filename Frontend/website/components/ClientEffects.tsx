'use client';

import { useEffect } from 'react';
import { useAppState } from '@/lib/store';

const ZOOM: Record<string, string> = { m: '1', l: '1.125', xl: '1.25' };

/** Applies the Settings page's appearance and accessibility choices to every page. */
export default function ClientEffects() {
  const app = useAppState();
  const settings = app?.settings;
  useEffect(() => {
    if (!settings) return;
    const root = document.documentElement;
    root.style.setProperty('--app-zoom', ZOOM[settings.size] || '1');
    root.classList.toggle('reduce-motion', !!settings.toggles.motion);
    root.classList.toggle('thick-focus', !!settings.toggles.focus);
    root.classList.toggle('strong-borders', !!settings.toggles.borders);
  }, [settings]);
  return null;
}
