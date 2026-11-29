import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// The Web Speech recognition API isn't in TypeScript's DOM lib yet.
type RecognitionResultList = ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>
interface Recognition extends EventTarget {
  lang: string
  continuous: boolean
  interimResults: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((e: { resultIndex: number; results: RecognitionResultList }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
}
type RecognitionCtor = new () => Recognition

function getRecognition(): RecognitionCtor | undefined {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

/** Push-to-talk speech recognition. Calls `onFinal` once with the full utterance. */
export function useSpeechRecognition(onFinal: (text: string) => void, lang = 'en-US') {
  const supported = typeof window !== 'undefined' && !!getRecognition()
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const [error, setError] = useState<string | null>(null)
  const rec = useRef<Recognition | null>(null)
  const finalText = useRef('')
  const onFinalRef = useRef(onFinal)
  useLayoutEffect(() => {
    onFinalRef.current = onFinal
  })

  const start = useCallback(() => {
    const Ctor = getRecognition()
    if (!Ctor || rec.current) return
    const r = new Ctor()
    r.lang = lang
    r.continuous = false
    r.interimResults = true
    finalText.current = ''
    r.onresult = (e) => {
      let live = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]
        if (res.isFinal) finalText.current += res[0].transcript
        else live += res[0].transcript
      }
      setInterim((finalText.current + live).trim())
    }
    r.onerror = (e) => {
      if (e.error !== 'aborted' && e.error !== 'no-speech') {
        setError(e.error === 'not-allowed' ? 'Microphone access was blocked. Allow the microphone in your browser settings to talk.' : 'I couldn’t hear that. Please try again.')
      }
    }
    r.onend = () => {
      rec.current = null
      setListening(false)
      setInterim('')
      const text = finalText.current.trim()
      if (text) onFinalRef.current(text)
    }
    setError(null)
    rec.current = r
    r.start()
    setListening(true)
  }, [lang])

  const stop = useCallback(() => rec.current?.stop(), [])
  const cancel = useCallback(() => {
    finalText.current = ''
    rec.current?.abort()
  }, [])

  useEffect(() => () => rec.current?.abort(), [])

  return { supported, listening, interim, error, start, stop, cancel }
}

/** Text-to-speech for agent replies. */
export function useSpeaker(rate: number) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [speaking, setSpeaking] = useState(false)

  const speak = useCallback(
    (text: string) => {
      if (!supported || !text) return
      const u = new SpeechSynthesisUtterance(text)
      u.rate = rate
      u.onstart = () => setSpeaking(true)
      u.onend = u.onerror = () => setSpeaking(window.speechSynthesis.speaking)
      window.speechSynthesis.speak(u)
    },
    [rate, supported],
  )

  const cancel = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  useEffect(() => () => {
    if (supported) window.speechSynthesis.cancel()
  }, [supported])

  return { supported, speaking, speak, cancel }
}

let audio: AudioContext | null = null

/** Short non-verbal sounds so the user knows what state the assistant is in without looking. */
export function earcon(kind: 'listen' | 'stop' | 'done' | 'ask' | 'error') {
  try {
    audio ??= new AudioContext()
    const tones: Record<typeof kind, number[]> = {
      listen: [660, 880],
      stop: [880, 660],
      done: [523, 659, 784],
      ask: [784, 784],
      error: [330, 262],
    }
    const now = audio.currentTime
    tones[kind].forEach((f, i) => {
      const osc = audio!.createOscillator()
      const gain = audio!.createGain()
      osc.type = 'sine'
      osc.frequency.value = f
      const t = now + i * 0.09
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.12, t + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16)
      osc.connect(gain).connect(audio!.destination)
      osc.start(t)
      osc.stop(t + 0.18)
    })
  } catch {
    // Audio is a nicety; never let it break the app.
  }
}
