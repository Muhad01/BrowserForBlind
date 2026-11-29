import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Logo } from '../components/Logo'
import {
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  GlobeIcon,
  MenuIcon,
  MicIcon,
  PanelIcon,
  PlusIcon,
  ReplayIcon,
  SendIcon,
  SpeakerIcon,
  SpeakerOffIcon,
  StopIcon,
} from '../components/icons'
import { SparkStage } from '../three/lazy'
import type { SparkMood } from '../three/Spark'
import { connectAgent, type AgentConnection, type ConnectionMode } from '../lib/agentClient'
import type { ServerMessage } from '../lib/protocol'
import { useChats, type Item, type Step } from '../lib/chats'
import { useSettings } from '../lib/settings'
import { earcon, useSpeaker, useSpeechRecognition } from '../lib/speech'
import './assistant.css'

const SUGGESTIONS = ['Read my latest email', 'What’s the weather today?', 'Read me the top news headlines', 'Book a ticket for Saturday evening']
const STOP_WORDS = /^(stop|cancel|abort|halt|never ?mind)\.?$/i

export default function Assistant() {
  const { chats, active, runningTask, pendingAsk, dispatch } = useChats()
  const [settings, updateSettings] = useSettings()
  const [mode, setMode] = useState<ConnectionMode>('connecting')
  const [frame, setFrame] = useState<{ image: string; url?: string } | null>(null)
  const [draft, setDraft] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)

  const conn = useRef<AgentConnection | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const logEndRef = useRef<HTMLDivElement>(null)
  const speaker = useSpeaker(settings.rate)

  // Keep the latest values reachable from the long-lived socket callback.
  const live = useRef({ settings, speaker })
  useLayoutEffect(() => {
    live.current = { settings, speaker }
  })

  /** Speak with the built-in voice, or hand the text to the screen reader when the voice is off. */
  const tell = useCallback((text: string) => {
    if (live.current.settings.voice && live.current.speaker.supported) live.current.speaker.speak(text)
    else setAnnouncement((prev) => (prev === text ? text + ' ' : text))
  }, [])

  const onServer = useCallback(
    (m: ServerMessage) => {
      if (m.type === 'frame') return setFrame({ image: m.image, url: m.url })
      dispatch({ type: 'server', msg: m })
      switch (m.type) {
        case 'step':
          if (live.current.settings.narrateSteps) tell(m.action)
          break
        case 'say':
          tell(m.text)
          break
        case 'ask':
          earcon('ask')
          tell(m.question)
          break
        case 'done':
          earcon(m.success ? 'done' : 'stop')
          tell(m.text)
          break
        case 'error':
          earcon('error')
          tell(m.message)
          break
      }
    },
    [dispatch, tell],
  )

  useEffect(() => {
    document.title = 'Assistant — Browser for Blind'
    const c = connectAgent(onServer, setMode)
    conn.current = c
    return () => c.close()
  }, [onServer])

  const submit = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text) return
      setDraft('')
      speaker.cancel()
      if (runningTask && STOP_WORDS.test(text)) {
        conn.current?.send({ type: 'stop', taskId: runningTask.taskId })
        dispatch({ type: 'stop', taskId: runningTask.taskId })
        return
      }
      if (pendingAsk) {
        conn.current?.send({ type: 'reply', taskId: pendingAsk.taskId, text })
        dispatch({ type: 'answer', taskId: pendingAsk.taskId, text })
        return
      }
      if (runningTask) {
        const note = 'I’m still working on your last task. Say “stop” to cancel it, or wait for me to finish.'
        dispatch({ type: 'local_note', text: note })
        tell(note)
        return
      }
      const taskId = crypto.randomUUID()
      setFrame(null)
      dispatch({ type: 'start_task', text, taskId })
      conn.current?.send({ type: 'task', taskId, text })
      setAnnouncement('Working on it.')
    },
    [dispatch, pendingAsk, runningTask, speaker, tell],
  )

  const mic = useSpeechRecognition((text) => {
    earcon('stop')
    submit(text)
  })

  const toggleMic = useCallback(() => {
    if (mic.listening) return mic.stop()
    speaker.cancel()
    earcon('listen')
    mic.start()
  }, [mic, speaker])

  const stopTask = useCallback(() => {
    if (!runningTask) return
    conn.current?.send({ type: 'stop', taskId: runningTask.taskId })
    dispatch({ type: 'stop', taskId: runningTask.taskId })
  }, [dispatch, runningTask])

  const lastReply = [...active.items].reverse().find((i) => i.kind === 'agent' || i.kind === 'ask')
  const repeatLast = useCallback(() => {
    if (!lastReply) return
    speaker.cancel()
    tell(lastReply.kind === 'ask' ? lastReply.question : lastReply.text)
  }, [lastReply, speaker, tell])

  const newChat = useCallback(() => {
    speaker.cancel()
    setFrame(null)
    dispatch({ type: 'new_chat' })
    setDrawerOpen(false)
    inputRef.current?.focus()
  }, [dispatch, speaker])

  // Global shortcuts. Alt-based so they don't collide with screen reader keys.
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const action = { m: toggleMic, n: newChat, r: repeatLast }[e.key.toLowerCase()]
        if (action) {
          e.preventDefault()
          action()
        }
        return
      }
      if (e.key === 'Escape') {
        if (drawerOpen) return setDrawerOpen(false)
        if (mic.listening) return mic.cancel()
        if (speaker.speaking) return speaker.cancel()
        if (runningTask) stopTask()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, mic, newChat, repeatLast, runningTask, speaker, stopTask, toggleMic])

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [active.items.length, runningTask?.steps.length])

  useEffect(() => {
    if (mic.error) tell(mic.error)
  }, [mic.error, tell])

  const mood: SparkMood = mic.listening ? 'listening' : speaker.speaking ? 'speaking' : runningTask?.status === 'running' ? 'working' : 'idle'
  const statusText = mic.listening
    ? 'Listening…'
    : runningTask?.status === 'waiting'
      ? 'Waiting for your answer'
      : runningTask
        ? 'Working on it…'
        : speaker.speaking
          ? 'Speaking…'
          : 'Ready'

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    submit(draft)
  }
  const onComposerKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit(draft)
    }
  }

  const lastStep = runningTask?.steps.at(-1) ?? findLastStep(active.items)
  const empty = active.items.length === 0

  return (
    <div className={`app-shell${settings.showLiveView ? ' with-live' : ''}`}>
      <a className="skip-link" href="#composer-input">
        Skip to message box
      </a>

      <aside className={`sidebar${drawerOpen ? ' open' : ''}`} aria-label="Tasks and settings">
        <div className="sidebar-top">
          <Logo />
          <button className="icon-btn drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Close sidebar">
            <CloseIcon />
          </button>
        </div>
        <button className="btn new-chat" onClick={newChat}>
          <PlusIcon /> New task <kbd>Alt N</kbd>
        </button>

        <nav aria-label="Previous tasks" className="history">
          <h2 className="side-heading">Recent</h2>
          <ul>
            {chats.map((c) => (
              <li key={c.id}>
                <button
                  className={`history-item${c.id === active.id ? ' current' : ''}`}
                  aria-current={c.id === active.id ? 'true' : undefined}
                  onClick={() => {
                    dispatch({ type: 'select_chat', id: c.id })
                    setDrawerOpen(false)
                  }}
                >
                  <span className="history-title">{c.title}</span>
                  <span className="history-time">{relTime(c.updatedAt)}</span>
                </button>
                <button className="icon-btn history-delete" aria-label={`Delete “${c.title}”`} onClick={() => dispatch({ type: 'delete_chat', id: c.id })}>
                  <CloseIcon />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section className="settings" aria-labelledby="settings-title">
          <h2 id="settings-title" className="side-heading">
            Voice
          </h2>
          <label className="switch">
            <input type="checkbox" checked={settings.voice} onChange={(e) => updateSettings({ voice: e.target.checked })} />
            <span className="switch-track" aria-hidden="true" />
            Read replies aloud
          </label>
          <label className="switch">
            <input type="checkbox" checked={settings.narrateSteps} onChange={(e) => updateSettings({ narrateSteps: e.target.checked })} />
            <span className="switch-track" aria-hidden="true" />
            Describe each step
          </label>
          <label className="range">
            <span>
              Speaking speed <output>{settings.rate.toFixed(2)}×</output>
            </span>
            <input type="range" min={0.6} max={2} step={0.05} value={settings.rate} onChange={(e) => updateSettings({ rate: Number(e.target.value) })} />
          </label>
          <p className="settings-hint">If you use a screen reader, turn off “Read replies aloud” so replies are passed to your screen reader and the two voices don’t overlap.</p>
        </section>

        <details className="shortcuts">
          <summary>Keyboard shortcuts</summary>
          <dl>
            <dt>
              <kbd>Alt M</kbd>
            </dt>
            <dd>Start or stop talking</dd>
            <dt>
              <kbd>Esc</kbd>
            </dt>
            <dd>Stop speaking, or stop the task</dd>
            <dt>
              <kbd>Alt R</kbd>
            </dt>
            <dd>Repeat the last reply</dd>
            <dt>
              <kbd>Alt N</kbd>
            </dt>
            <dd>New task</dd>
          </dl>
        </details>
      </aside>
      {drawerOpen && <div className="scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" />}

      <main className="chat" aria-labelledby="chat-title">
        <header className="chat-header">
          <button className="icon-btn drawer-open" onClick={() => setDrawerOpen(true)} aria-label="Open tasks and settings">
            <MenuIcon />
          </button>
          <h1 id="chat-title" className="chat-title">
            {empty ? 'New task' : active.title}
          </h1>
          <ModePill mode={mode} />
          <button
            className="icon-btn"
            onClick={() => {
              if (settings.voice) speaker.cancel()
              updateSettings({ voice: !settings.voice })
            }}
            aria-pressed={settings.voice}
            aria-label="Read replies aloud"
            title="Read replies aloud"
          >
            {settings.voice ? <SpeakerIcon /> : <SpeakerOffIcon />}
          </button>
          <button
            className="icon-btn live-toggle"
            onClick={() => updateSettings({ showLiveView: !settings.showLiveView })}
            aria-pressed={settings.showLiveView}
            aria-label="Show live browser view"
            title="Live browser view"
          >
            <PanelIcon />
          </button>
        </header>

        {mode === 'demo' && (
          <p className="demo-banner" role="note">
            <strong>Demo mode.</strong> The browser server isn’t connected, so replies are simulated. Start the backend and reload to browse for real.
          </p>
        )}

        <div className="log" role="log" aria-live="off" aria-label="Conversation">
          {empty ? (
            <Welcome mood={mood} onPick={submit} />
          ) : (
            <ol className="items">
              {active.items.map((it) => (
                <ChatItem key={it.id} item={it} onAnswer={submit} canAnswer={pendingAsk?.id === it.id} />
              ))}
            </ol>
          )}
          <div ref={logEndRef} />
        </div>

        <form className="composer" onSubmit={onSubmit} aria-label="Tell the assistant what to do">
          <div className={`composer-box${mic.listening ? ' is-listening' : ''}`}>
            <button
              type="button"
              className="orb-btn"
              onClick={toggleMic}
              aria-pressed={mic.listening}
              disabled={!mic.supported}
              aria-label={mic.supported ? (mic.listening ? 'Stop listening' : 'Talk to the assistant') : 'Voice input is not supported in this browser'}
              title={mic.supported ? 'Talk (Alt M)' : 'Voice input needs Chrome or Edge'}
            >
              <SparkStage className="orb-stage" mood={mood} rays={10} followPointer={false} distance={6.4} />
              <span className="orb-mic" aria-hidden="true">
                <MicIcon />
              </span>
            </button>
            <label htmlFor="composer-input" className="visually-hidden">
              {pendingAsk ? 'Your answer' : 'What would you like to do?'}
            </label>
            <textarea
              id="composer-input"
              ref={inputRef}
              rows={1}
              value={mic.listening ? mic.interim : draft}
              readOnly={mic.listening}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onComposerKey}
              placeholder={mic.listening ? 'Listening…' : pendingAsk ? 'Answer, e.g. “yes” or “no”…' : 'Say or type what you want to do…'}
              autoFocus
            />
            {runningTask ? (
              <button type="button" className="send-btn stop" onClick={stopTask} aria-label="Stop the task (Escape)" title="Stop (Esc)">
                <StopIcon />
              </button>
            ) : null}
            <button type="submit" className="send-btn" disabled={!draft.trim() || mic.listening} aria-label="Send">
              <SendIcon />
            </button>
          </div>
          <div className="composer-meta">
            <span className="status" aria-hidden="true">
              <span className={`dot${mood === 'idle' ? '' : ' live'}`} /> {statusText}
            </span>
            <span className="hints">
              <kbd>Alt M</kbd> talk · <kbd>Esc</kbd> stop · <kbd>Alt R</kbd> repeat
              {lastReply && (
                <button type="button" className="link-btn" onClick={repeatLast}>
                  <ReplayIcon /> Repeat last reply
                </button>
              )}
            </span>
          </div>
        </form>
        <div className="visually-hidden" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>
      </main>

      {settings.showLiveView && (
        <aside className="live-panel" aria-label="Live browser view, for sighted helpers">
          <header className="live-header">
            <h2>Live view</h2>
            <span className="live-sub">What the agent’s browser is showing</span>
            <button className="icon-btn" onClick={() => updateSettings({ showLiveView: false })} aria-label="Hide live view">
              <CloseIcon />
            </button>
          </header>
          <LiveBrowser frame={frame} step={lastStep} working={runningTask?.status === 'running'} />
          {runningTask && runningTask.steps.length > 0 && (
            <ol className="live-steps">
              {runningTask.steps.map((s) => (
                <li key={s.n}>
                  <span className="live-n">{s.n}</span> {s.action}
                </li>
              ))}
            </ol>
          )}
        </aside>
      )}
    </div>
  )
}

function findLastStep(items: Item[]): Step | undefined {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i]
    if (it.kind === 'task' && it.steps.length) return it.steps.at(-1)
  }
}

function ModePill({ mode }: { mode: ConnectionMode }) {
  const label = { connecting: 'Connecting…', live: 'Connected', demo: 'Demo', reconnecting: 'Reconnecting…' }[mode]
  return (
    <span className="pill mode-pill" role="status">
      <span className={`dot${mode === 'live' ? ' live' : mode === 'demo' ? ' warn' : ''}`} aria-hidden="true" />
      <span className="visually-hidden">Server: </span>
      {label}
    </span>
  )
}

function Welcome({ mood, onPick }: { mood: SparkMood; onPick: (t: string) => void }) {
  return (
    <div className="welcome">
      <SparkStage className="welcome-stage" mood={mood} distance={6.6} />
      <h2>What would you like to do?</h2>
      <p>
        Press <kbd>Alt M</kbd> and speak, or type below. I’ll do the browsing and tell you what I find.
      </p>
      <ul className="suggestions" aria-label="Suggestions">
        {SUGGESTIONS.map((s) => (
          <li key={s}>
            <button className="suggestion" onClick={() => onPick(s)}>
              {s}
              <ChevronIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ChatItem({ item, onAnswer, canAnswer }: { item: Item; onAnswer: (t: string) => void; canAnswer: boolean }) {
  switch (item.kind) {
    case 'user':
      return (
        <li className="msg msg-user">
          <h3 className="visually-hidden">You said</h3>
          <p>{item.text}</p>
        </li>
      )
    case 'agent':
      return (
        <li className={`msg msg-agent${item.success ? '' : ' muted'}`}>
          <h3 className="visually-hidden">Assistant</h3>
          <span className="agent-avatar" aria-hidden="true" />
          <p>{item.text}</p>
        </li>
      )
    case 'say':
      return (
        <li className="msg msg-say">
          <SpeakerIcon aria-hidden="true" />
          <p>{item.text}</p>
        </li>
      )
    case 'error':
      return (
        <li className="msg msg-error" role="alert">
          <p>{item.text}</p>
        </li>
      )
    case 'ask':
      return (
        <li className="msg msg-ask">
          <h3 className="ask-label">The assistant needs your OK</h3>
          <p>{item.question}</p>
          {item.answer ? (
            <p className="ask-answer">
              <CheckIcon aria-hidden="true" /> You answered: {item.answer}
            </p>
          ) : (
            <div className="ask-options" role="group" aria-label="Answer">
              {item.options.map((o, i) => (
                <button key={o} className={`btn btn-sm${i === 0 ? '' : ' btn-ghost'}`} disabled={!canAnswer} onClick={() => onAnswer(o)}>
                  {o}
                </button>
              ))}
            </div>
          )}
        </li>
      )
    case 'task':
      return <TaskSteps task={item} />
  }
}

function TaskSteps({ task }: { task: Extract<Item, { kind: 'task' }> }) {
  const running = task.status === 'running' || task.status === 'waiting'
  const label = {
    running: 'Working',
    waiting: 'Paused, waiting for you',
    done: 'Done',
    failed: 'Couldn’t finish',
    stopped: 'Stopped',
  }[task.status]
  const count = task.steps.length
  return (
    <li className={`msg msg-task status-${task.status}`}>
      <details open={running || undefined}>
        <summary>
          <span className="task-icon" aria-hidden="true">
            {running ? <span className="spinner" /> : task.status === 'done' ? <CheckIcon /> : <StopIcon />}
          </span>
          <span>
            {label}
            {count > 0 && ` · ${count} step${count === 1 ? '' : 's'}`}
          </span>
          <ChevronIcon className="task-chevron" aria-hidden="true" />
        </summary>
        <ol className="task-steps">
          {task.steps.map((s) => (
            <li key={s.n}>
              <span className="step-dot" aria-hidden="true" />
              <span className="step-text">{s.action}</span>
              {s.url && <span className="step-host">{hostOf(s.url)}</span>}
            </li>
          ))}
          {task.status === 'running' && count === 0 && <li className="step-pending">Starting the browser…</li>}
        </ol>
      </details>
    </li>
  )
}

function LiveBrowser({ frame, step, working }: { frame: { image: string; url?: string } | null; step?: Step; working: boolean }) {
  const url = frame?.url ?? step?.url
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="tl" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">
          <GlobeIcon aria-hidden="true" />
          {url ? url.replace(/^https?:\/\//, '') : 'about:blank'}
        </span>
      </div>
      <div className="browser-body">
        {frame ? (
          <img src={frame.image} alt={step ? `Agent’s browser. Latest step: ${step.action}` : 'Agent’s browser'} />
        ) : (
          <div className="browser-mock" aria-hidden="true">
            {step ? (
              <>
                <span className="mock-line w60" />
                <span className="mock-line w90" />
                <span className="mock-line w75" />
                <span className="mock-block" />
                <span className="mock-line w40" />
                <span className="mock-line w80" />
                {working && <span className="mock-cursor" />}
              </>
            ) : (
              <p className="mock-empty">The agent’s browser will appear here when a task starts.</p>
            )}
          </div>
        )}
        {step && working && (
          <div className="browser-action">
            <span className="spinner" aria-hidden="true" /> {step.action}
          </div>
        )}
      </div>
    </div>
  )
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function relTime(t: number) {
  const s = (Date.now() - t) / 1000
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  return new Date(t).toLocaleDateString()
}
