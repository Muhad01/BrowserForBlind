'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
import { getState } from './store';

/** Speaks text with the browser's built-in voices when "Speak responses aloud" is on. */
export function speak(text: string, opts: { force?: boolean; onEnd?: () => void } = {}) {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
  const { settings } = getState();
  if (!synth || (!opts.force && !settings.toggles.speak)) {
    opts.onEnd?.();
    return false;
  }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = settings.rate || 1;
  const voices = synth.getVoices().filter((v) => v.lang.startsWith('en'));
  if (settings.voice === 'Natural voice 1' && voices[0]) u.voice = voices[0];
  if (settings.voice === 'Natural voice 2' && voices[1]) u.voice = voices[1];
  u.onend = () => opts.onEnd?.();
  u.onerror = () => opts.onEnd?.();
  synth.speak(u);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
}

export function speechRecognitionSupported() {
  return typeof window !== 'undefined' && !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
}

const LANGS: Record<string, string> = {
  'English (Pakistan)': 'en-PK',
  'English (United Kingdom)': 'en-GB',
  'English (United States)': 'en-US',
};

export type Listener = { stop: () => void };

/** Starts the browser's speech recognition. Returns null when unsupported. */
export function listen(handlers: {
  onInterim: (text: string) => void;
  onFinal: (text: string) => void;
  onError: (reason: 'denied' | 'nothing' | 'other') => void;
}): Listener | null {
  const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SR) return null;
  const rec = new SR();
  rec.lang = LANGS[getState().settings.lang] || 'en-US';
  rec.interimResults = true;
  rec.continuous = getState().settings.listen === 'press';
  let finalText = '';
  let failed = false;
  rec.onresult = (e: any) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript;
      else interim += r[0].transcript;
    }
    handlers.onInterim((finalText + ' ' + interim).trim());
  };
  rec.onerror = (e: any) => {
    failed = true;
    handlers.onError(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'denied' : e.error === 'no-speech' ? 'nothing' : 'other');
  };
  rec.onend = () => {
    if (failed) return;
    if (finalText.trim()) handlers.onFinal(finalText.trim());
    else handlers.onError('nothing');
  };
  try {
    rec.start();
  } catch {
    return null;
  }
  return { stop: () => rec.stop() };
}
