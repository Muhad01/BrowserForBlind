'use client';

import { useSyncExternalStore } from 'react';

/*
 * Local, browser-only data store. Everything lives in localStorage so the app
 * works without a backend; replace these functions with API calls later.
 */

export type StepStatus = 'pending' | 'running' | 'done' | 'failed' | 'cancelled';
export type StepKind = 'action' | 'perception' | 'confirm' | 'intervene';

export type Step = {
  id: string;
  action: string;
  target: string;
  label: string;
  kind: StepKind;
  status: StepStatus;
  note?: string;
  error?: { title: string; text: string };
  at?: number;
  /** Instructions for the simulated agent: what to say, where to go, how it can fail. */
  meta?: {
    say?: string;
    url?: string;
    flaky?: { title: string; text: string; recovered: string; action: string; target: string };
    fail?: { title: string; text: string };
    approval?: Approval['kind'];
    intervention?: 'captcha' | 'mfa';
  };
};

export type Message = {
  id: string;
  role: 'user' | 'cight' | 'notice';
  text: string;
  at: number;
  tone?: 'ok' | 'err' | 'warn';
  link?: { href: string; label: string };
};

export type TaskStatus = 'running' | 'awaiting' | 'paused' | 'completed' | 'failed' | 'cancelled';

export type Approval = {
  kind: 'submitForm' | 'purchase' | 'sendMessage' | 'deleteData';
  title: string;
  what: string;
  facts: { k: string; v: string }[];
  why: string;
  yes: string;
  no: string;
  doneYes: string;
  doneNo: string;
  answer?: 'yes' | 'no';
};

export type Task = {
  id: string;
  sessionId: string;
  command: string;
  source: 'voice' | 'typed';
  status: TaskStatus;
  createdAt: number;
  finishedAt?: number;
  goal: string;
  website: string;
  lookingFor: string;
  conditions: string;
  url: string;
  page: { kind: 'products'; items: { name: string; price: number }[]; target: number } | { kind: 'article'; title: string } | { kind: 'form'; title: string } | { kind: 'blank' };
  steps: Step[];
  messages: Message[];
  outcome?: string;
  note?: string;
  retries: number;
  approval?: Approval;
  intervention?: 'captcha' | 'mfa';
};

export type Session = {
  id: string;
  title: string;
  url: string;
  profile: string;
  status: 'active' | 'inactive' | 'error' | 'closed';
  createdAt: number;
  lastAt: number;
};

export type Settings = {
  toggles: Record<string, boolean>;
  size: string;
  listen: string;
  detail: string;
  rate: number;
  voice: string;
  lang: string;
  mic: string;
};

export type Account = { name: string; email: string; password: string };

export type ContactMessage = { id: string; name: string; email: string; topic: string; message: string; at: number };

export type AppState = {
  v: 1;
  user: { name: string; email: string } | null;
  accounts: Account[];
  sessions: Session[];
  currentSessionId: string | null;
  tasks: Task[];
  settings: Settings;
  contact: ContactMessage[];
};

const KEY = 'cight-data-v2';
export const DEMO_ACCOUNT: Account = { name: 'Hamza Rauf', email: 'demo@cight.app', password: 'demo1234' };

export const DEFAULT_SETTINGS: Settings = {
  toggles: { motion: false, autoSend: false, earcon: true, speak: true, announce: true, autoDescribe: false, sr: true, focus: false, borders: false },
  size: 'm',
  listen: 'press',
  detail: 'brief',
  rate: 1,
  voice: 'System default',
  lang: 'English (Pakistan)',
  mic: 'Default microphone',
};

let counter = 0;
export function uid(prefix = 'id') {
  counter += 1;
  return prefix + '-' + Date.now().toString(36) + '-' + counter.toString(36) + Math.random().toString(36).slice(2, 6);
}

// ---------- seed data (mirrors the design's example content) ----------
function seedTask(p: {
  sessionId: string; command: string; status: TaskStatus; at: number; durS: number;
  steps: [action: string, target: string, label: string, kind?: StepKind, note?: string][];
  error?: { title: string; text: string };
  source?: 'voice' | 'typed'; note: string; website: string; url: string; outcome: string;
  goal: string; lookingFor: string; conditions: string;
}): Task {
  const last = p.steps.length - 1;
  const steps: Step[] = p.steps.map(([action, target, label, kind, note], i) => ({
    id: uid('st'), action, target, label, kind: kind || 'action', note,
    status: i === last && p.status !== 'completed' ? (p.status === 'failed' ? 'failed' : 'cancelled') : 'done',
    error: i === last && p.status === 'failed' ? p.error : undefined,
    at: p.at + Math.round(((i + 1) * p.durS * 1000) / (p.steps.length + 1)),
  }));
  return {
    id: uid('task'), sessionId: p.sessionId, command: p.command, source: p.source || 'voice', status: p.status,
    createdAt: p.at, finishedAt: p.at + p.durS * 1000, goal: p.goal, website: p.website, lookingFor: p.lookingFor, conditions: p.conditions,
    url: p.url, page: { kind: 'blank' }, steps, retries: 0, note: p.note, outcome: p.outcome,
    messages: [
      { id: uid('m'), role: 'user', text: p.command, at: p.at },
      { id: uid('m'), role: 'cight', text: p.outcome, at: p.at + p.durS * 1000, tone: p.status === 'completed' ? 'ok' : 'err' },
    ],
  };
}

function seed(): AppState {
  const now = Date.now();
  const min = 60_000, hour = 60 * min, day = 24 * hour;
  const s1 = uid('ses'), s2 = uid('ses'), s3 = uid('ses'), c1 = uid('ses'), c2 = uid('ses'), c3 = uid('ses');
  const sessions: Session[] = [
    { id: s1, title: 'Shopping on the demo store', url: 'demo-store.cight.local', profile: 'Personal', status: 'active', createdAt: now - 2 * hour, lastAt: now - 5 * min },
    { id: s2, title: 'Reading about the Indus Valley', url: 'en.wikipedia.org/wiki/Indus_Valley_Civilisation', profile: 'Personal', status: 'inactive', createdAt: now - 3 * hour, lastAt: now - 25 * min },
    { id: s3, title: 'Visual Gallery review', url: 'gallery.cight.local/exhibitions/monsoon', profile: 'Study', status: 'error', createdAt: now - day, lastAt: now - day + 10 * min },
    { id: c1, title: 'Checking train times', url: 'pakrail.example/timetable', profile: 'Personal', status: 'closed', createdAt: now - 4 * day, lastAt: now - 4 * day },
    { id: c2, title: 'Reading the morning news', url: 'en.wikipedia.org/wiki/Portal:Current_events', profile: 'Personal', status: 'closed', createdAt: now - 5 * day, lastAt: now - 5 * day },
    { id: c3, title: 'Gallery accessibility test', url: 'gallery.cight.local', profile: 'Study', status: 'closed', createdAt: now - 10 * day, lastAt: now - 10 * day },
  ];
  const store = 'demo-store.cight.local';
  const tasks: Task[] = [
    seedTask({
      sessionId: s1, command: 'Add the cheapest black backpack under $50 to my cart', status: 'completed', at: now - 40 * min, durS: 72,
      note: 'Recovered once: the price filter had moved', website: 'Controlled Demo Store', url: store, outcome: 'The Trailhead Daypack ($34) was added to your cart.',
      goal: 'Add one product to the cart', lookingFor: 'Backpack · colour black', conditions: 'Price under $50 · choose the cheapest',
      steps: [
        ['navigate', store, 'Opened the demo store'],
        ['type', 'search box ← “black backpack”', 'Searched for “black backpack”', 'action', '24 results'],
        ['select', 'Price ▸ “Under $50”', 'Filtered prices through the Price menu', 'action', '6 results left'],
        ['describe', 'results list', 'Read the results and picked the cheapest', 'perception', 'Trailhead Daypack, $34'],
        ['click', 'product “Trailhead Daypack”', 'Opened the Trailhead Daypack'],
        ['click', 'button “Add to cart”', 'Added it to your cart', 'action', 'Cart now shows 1 item'],
      ],
    }),
    seedTask({
      sessionId: s2, command: 'Read me the summary of the Indus Valley Civilisation', status: 'completed', at: now - 90 * min, durS: 38,
      note: 'Page described and read aloud', website: 'Wikipedia', url: 'en.wikipedia.org', outcome: 'I read you the summary of the Indus Valley Civilisation.',
      goal: 'Read an article aloud', lookingFor: 'Article: Indus Valley Civilisation', conditions: 'Read the summary',
      steps: [
        ['navigate', 'en.wikipedia.org', 'Opened Wikipedia'],
        ['type', 'search ← “Indus Valley Civilisation”', 'Searched for the article'],
        ['click', 'article “Indus Valley Civilisation”', 'Opened the article'],
        ['describe', 'article summary', 'Read the summary aloud', 'perception', 'Map of the main cities described'],
      ],
    }),
    seedTask({
      sessionId: s3, command: 'Describe the photos in the Monsoon exhibition', status: 'completed', at: now - day, durS: 21,
      note: '1 image marked as uncertain', website: 'Visual Gallery', url: 'gallery.cight.local', outcome: 'I described 3 photos. One image near the footer was too small to read.',
      goal: 'Describe the current page', lookingFor: 'Photos', conditions: 'Say when something is unclear',
      steps: [
        ['navigate', 'gallery.cight.local/exhibitions/monsoon', 'Opened the exhibition page'],
        ['describe', 'images', 'Described the photos', 'perception', '1 image marked as uncertain'],
      ],
    }),
    seedTask({
      sessionId: c1, command: 'Find the next train to Lahore', status: 'failed', at: now - 4 * day, durS: 30, source: 'typed',
      note: 'The website could not be reached', website: 'Train times', url: 'pakrail.example', outcome: 'The train times website could not be reached, so I stopped.',
      goal: 'Find the next train to Lahore', lookingFor: 'Timetable', conditions: 'Next departure',
      steps: [['navigate', 'pakrail.example/timetable', 'Open the timetable']],
      error: { title: 'Website unreachable', text: 'The site did not respond after 30 seconds. Nothing was clicked or typed.' },
    }),
    seedTask({
      sessionId: s1, command: 'Update my delivery address', status: 'cancelled', at: now - 6 * day, durS: 52,
      note: 'You declined the confirmation — nothing was changed', website: 'Controlled Demo Store', url: store + '/account', outcome: 'Nothing was changed. You declined the confirmation.',
      goal: 'Update your delivery details', lookingFor: 'Address form', conditions: 'Ask before sending personal details',
      steps: [
        ['navigate', store + '/account/address', 'Opened the address form'],
        ['type', 'address fields ← saved “Home”', 'Filled in your saved address'],
        ['click', 'button “Save address”', 'Save the address', 'confirm', 'You declined'],
      ],
    }),
    seedTask({
      sessionId: s1, command: 'Sign in to the demo store', status: 'completed', at: now - 7 * day, durS: 125,
      note: 'Paused once for your security code', website: 'Controlled Demo Store', url: store + '/login', outcome: 'You are signed in to the demo store.',
      goal: 'Sign in to the demo store', lookingFor: 'Login form', conditions: 'Use your saved sign-in',
      steps: [
        ['navigate', store + '/login', 'Opened the sign-in page'],
        ['type', 'password ← ••••••••', 'Filled in your saved password', 'action', 'Not read aloud'],
        ['wait', 'one-time code', 'Waited for your security code', 'intervene', 'Completed by you'],
        ['click', 'button “Continue”', 'Finished signing in', 'action', 'Signed in'],
      ],
    }),
  ];
  return {
    v: 1, user: null, accounts: [DEMO_ACCOUNT], sessions, currentSessionId: s1, tasks,
    settings: structuredClone(DEFAULT_SETTINGS), contact: [],
  };
}

// ---------- store plumbing ----------
let state: AppState | null = null;
const listeners = new Set<() => void>();

function load(): AppState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed && parsed.v === 1) {
        parsed.settings = { ...DEFAULT_SETTINGS, ...parsed.settings, toggles: { ...DEFAULT_SETTINGS.toggles, ...parsed.settings?.toggles } };
        return parsed;
      }
    }
  } catch {}
  return seed();
}

function save() {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}

export function getState(): AppState {
  if (!state) {
    state = load();
    save();
    window.addEventListener('storage', (e) => {
      if (e.key !== KEY) return;
      state = load();
      listeners.forEach((l) => l());
    });
  }
  return state;
}

/** Apply a change to a copy of the state, persist it and notify subscribers. */
export function update(fn: (draft: AppState) => void) {
  const draft = structuredClone(getState());
  fn(draft);
  state = draft;
  save();
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Returns null during server render and hydration, then the live state. */
export function useAppState(): AppState | null {
  return useSyncExternalStore(subscribe, getState, () => null);
}

export function resetAll(keepUser = false) {
  const user = keepUser ? getState().user : null;
  state = seed();
  state.user = user;
  save();
  listeners.forEach((l) => l());
}

// ---------- selectors & formatting ----------
export function currentSession(s: AppState) {
  return s.sessions.find((x) => x.id === s.currentSessionId && x.status !== 'closed') || null;
}
export function sessionTasks(s: AppState, sessionId: string) {
  return s.tasks.filter((t) => t.sessionId === sessionId).sort((a, b) => a.createdAt - b.createdAt);
}
export function findTask(s: AppState, id?: string | null) {
  return s.tasks.find((t) => t.id === id) || null;
}
export function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('') || '?';
}

const pad = (n: number) => String(n).padStart(2, '0');
export function fmtTime(ts: number, seconds = false) {
  const d = new Date(ts);
  return pad(d.getHours()) + ':' + pad(d.getMinutes()) + (seconds ? ':' + pad(d.getSeconds()) : '');
}
export function fmtWhen(ts: number) {
  const d = new Date(ts);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dayStart = new Date(d); dayStart.setHours(0, 0, 0, 0);
  const diff = Math.round((today.getTime() - dayStart.getTime()) / 86_400_000);
  if (diff === 0) return 'Today, ' + fmtTime(ts);
  if (diff === 1) return 'Yesterday, ' + fmtTime(ts);
  return d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }) + ', ' + fmtTime(ts);
}
export function fmtAgo(ts: number) {
  const m = Math.round((Date.now() - ts) / 60_000);
  if (m < 1) return 'Just now';
  if (m < 60) return m + (m === 1 ? ' minute ago' : ' minutes ago');
  const h = Math.round(m / 60);
  if (h < 12) return h + (h === 1 ? ' hour ago' : ' hours ago');
  return fmtWhen(ts);
}
export function fmtDuration(ms: number) {
  const s = Math.max(1, Math.round(ms / 1000));
  if (s < 60) return s + ' s';
  return Math.floor(s / 60) + ' min ' + pad(s % 60) + ' s';
}
