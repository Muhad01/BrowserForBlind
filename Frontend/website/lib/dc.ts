'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { type AppState, update, useAppState } from './store';
import { resumeRunningTasks } from './agent';

/**
 * Minimal stand-in for the design tool's DCLogic runtime, so each page's
 * original `renderVals()` logic runs inside a React component. `app` is the
 * shared local data store (null until the browser has loaded it).
 */
export class DCLogic {
  props: Record<string, any> = {};
  state: Record<string, any> = {};
  app: AppState | null = null;
  /** Theme saved in localStorage ('light' | 'dark'), available on the first client render. */
  storedTheme: string | null = null;
  /** Settings page theme choice ('light' | 'dark' | 'system'). */
  storedThemeChoice: string | null = null;
  router: ReturnType<typeof useRouter> | null = null;
  setState: (patch: Record<string, any>) => void = () => {};
  componentDidMount(): void {}
  componentWillUnmount(): void {}
  renderVals(): Record<string, any> {
    return {};
  }
}

function readKey(key: string) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function subscribeStorage(cb: () => void) {
  window.addEventListener('storage', cb);
  return () => window.removeEventListener('storage', cb);
}
/** Reads a localStorage key during render (null on the server, so hydration still matches). */
function useStoredKey(key: string, serverValue: string | null = null) {
  return useSyncExternalStore(subscribeStorage, () => readKey(key), () => serverValue);
}

export function useDC(Logic: new () => DCLogic, props: Record<string, any>) {
  const [state, setState] = useState<Record<string, any>>({});
  const app = useAppState();
  const router = useRouter();
  const storedTheme = useStoredKey('cight-theme', props.serverTheme ?? null);
  const storedThemeChoice = useStoredKey('cight-theme-choice');
  const ref = useRef<DCLogic | null>(null);
  if (!ref.current) ref.current = new Logic();
  const inst = ref.current;
  inst.props = props;
  inst.state = state;
  inst.app = app;
  inst.storedTheme = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : null;
  inst.storedThemeChoice = storedThemeChoice === 'dark' || storedThemeChoice === 'light' || storedThemeChoice === 'system' ? storedThemeChoice : null;
  inst.router = router;
  inst.setState = (patch) => setState((prev) => ({ ...prev, ...patch }));

  // Mirror the saved theme into a cookie so server renders match it (no light flash on reload).
  useEffect(() => {
    const t = readKey('cight-theme');
    if (t && !document.cookie.includes('cight-theme=' + t)) {
      document.cookie = 'cight-theme=' + t + '; path=/; max-age=31536000; samesite=lax';
    }
  });

  useEffect(() => {
    resumeRunningTasks();
    inst.componentDidMount();
    return () => inst.componentWillUnmount();
  }, [inst]);

  return inst.renderVals();
}

let explicitSignOut = false;

/** Signs the user out and goes to the sign-in page without a "return to" link. */
export function signOut(router: ReturnType<typeof useRouter>) {
  explicitSignOut = true;
  update((d) => { d.user = null; });
  router.replace('/sign-in');
}

/** For app pages: sends signed-out visitors to the sign-in page. */
export function useRequireUser() {
  const app = useAppState();
  const router = useRouter();
  const signedOut = app !== null && !app.user;
  useEffect(() => {
    if (!signedOut) return;
    if (explicitSignOut) {
      explicitSignOut = false;
      return;
    }
    router.replace('/sign-in?next=' + encodeURIComponent(window.location.pathname + window.location.search));
  }, [signedOut, router]);
  return app !== null && !!app.user;
}
