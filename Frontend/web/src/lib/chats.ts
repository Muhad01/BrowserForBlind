import { useEffect, useReducer } from 'react'
import type { ServerMessage } from './protocol'

export type Step = { n: number; action: string; url?: string }
export type TaskStatus = 'running' | 'waiting' | 'done' | 'failed' | 'stopped'

export type Item =
  | { id: string; kind: 'user'; text: string }
  | { id: string; kind: 'agent'; text: string; success: boolean }
  | { id: string; kind: 'say'; text: string }
  | { id: string; kind: 'task'; taskId: string; steps: Step[]; status: TaskStatus }
  | { id: string; kind: 'ask'; taskId: string; question: string; options: string[]; answer?: string }
  | { id: string; kind: 'error'; text: string }

export type Chat = { id: string; title: string; items: Item[]; updatedAt: number }

type State = { chats: Chat[]; activeId: string }

type Action =
  | { type: 'new_chat' }
  | { type: 'select_chat'; id: string }
  | { type: 'delete_chat'; id: string }
  | { type: 'start_task'; text: string; taskId: string }
  | { type: 'answer'; taskId: string; text: string }
  | { type: 'stop'; taskId: string }
  | { type: 'local_note'; text: string }
  | { type: 'server'; msg: ServerMessage }

const KEY = 'bfb.chats.v1'
const uid = () => crypto.randomUUID()
const blank = (): Chat => ({ id: uid(), title: 'New task', items: [], updatedAt: Date.now() })

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const s = JSON.parse(raw) as State
      // Anything still "running" from a previous visit can't be resumed.
      for (const c of s.chats)
        for (const it of c.items) if (it.kind === 'task' && (it.status === 'running' || it.status === 'waiting')) it.status = 'stopped'
      if (s.chats.length) return s
    }
  } catch {
    // Corrupt or unavailable storage: start fresh.
  }
  const c = blank()
  return { chats: [c], activeId: c.id }
}

function patchChat(state: State, chatId: string, fn: (c: Chat) => Chat): State {
  return {
    ...state,
    chats: state.chats.map((c) => (c.id === chatId ? { ...fn(c), updatedAt: Date.now() } : c)).sort((a, b) => b.updatedAt - a.updatedAt),
  }
}

const chatOfTask = (state: State, taskId?: string) =>
  (taskId && state.chats.find((c) => c.items.some((i) => i.kind === 'task' && i.taskId === taskId))?.id) || state.activeId

const setTaskStatus = (items: Item[], taskId: string, status: TaskStatus) =>
  items.map((i) => (i.kind === 'task' && i.taskId === taskId ? { ...i, status } : i))

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case 'new_chat': {
      const active = state.chats.find((c) => c.id === state.activeId)
      if (active && active.items.length === 0) return state
      const c = blank()
      return { chats: [c, ...state.chats], activeId: c.id }
    }
    case 'select_chat':
      return { ...state, activeId: a.id }
    case 'delete_chat': {
      const chats = state.chats.filter((c) => c.id !== a.id)
      if (!chats.length) chats.push(blank())
      return { chats, activeId: state.activeId === a.id ? chats[0].id : state.activeId }
    }
    case 'start_task':
      return patchChat(state, state.activeId, (c) => ({
        ...c,
        title: c.items.length ? c.title : a.text.length > 48 ? a.text.slice(0, 46) + '…' : a.text,
        items: [...c.items, { id: uid(), kind: 'user', text: a.text }, { id: uid(), kind: 'task', taskId: a.taskId, steps: [], status: 'running' }],
      }))
    case 'answer':
      return patchChat(state, chatOfTask(state, a.taskId), (c) => ({
        ...c,
        items: [
          ...setTaskStatus(
            c.items.map((i) => (i.kind === 'ask' && i.taskId === a.taskId && !i.answer ? { ...i, answer: a.text } : i)),
            a.taskId,
            'running',
          ),
          { id: uid(), kind: 'user', text: a.text },
        ],
      }))
    case 'stop':
      return patchChat(state, chatOfTask(state, a.taskId), (c) => ({ ...c, items: setTaskStatus(c.items, a.taskId, 'stopped') }))
    case 'local_note':
      return patchChat(state, state.activeId, (c) => ({ ...c, items: [...c.items, { id: uid(), kind: 'say', text: a.text }] }))
    case 'server': {
      const m = a.msg
      if (m.type === 'ready' || m.type === 'frame') return state
      const chatId = chatOfTask(state, m.taskId)
      return patchChat(state, chatId, (c) => {
        switch (m.type) {
          case 'step':
            return {
              ...c,
              items: c.items.map((i) =>
                i.kind === 'task' && i.taskId === m.taskId ? { ...i, status: 'running', steps: [...i.steps, { n: m.step, action: m.action, url: m.url }] } : i,
              ),
            }
          case 'say':
            return { ...c, items: [...c.items, { id: uid(), kind: 'say', text: m.text }] }
          case 'ask':
            return {
              ...c,
              items: [
                ...setTaskStatus(c.items, m.taskId, 'waiting'),
                { id: uid(), kind: 'ask', taskId: m.taskId, question: m.question, options: m.options?.length ? m.options : ['Yes', 'No'] },
              ],
            }
          case 'done': {
            const task = c.items.find((i) => i.kind === 'task' && i.taskId === m.taskId)
            const wasStopped = task?.kind === 'task' && task.status === 'stopped'
            return {
              ...c,
              items: [
                ...setTaskStatus(c.items, m.taskId, m.success ? 'done' : wasStopped ? 'stopped' : 'failed'),
                { id: uid(), kind: 'agent', text: m.text, success: m.success },
              ],
            }
          }
          case 'error':
            return {
              ...c,
              items: [...(m.taskId ? setTaskStatus(c.items, m.taskId, 'failed') : c.items), { id: uid(), kind: 'error', text: m.message }],
            }
        }
      })
    }
  }
}

export function useChats() {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Storage full or blocked; history just won't persist.
    }
  }, [state])

  const active = state.chats.find((c) => c.id === state.activeId) ?? state.chats[0]
  const runningTask = [...active.items].reverse().find((i) => i.kind === 'task' && (i.status === 'running' || i.status === 'waiting')) as
    | Extract<Item, { kind: 'task' }>
    | undefined
  const pendingAsk = runningTask?.status === 'waiting'
    ? ([...active.items].reverse().find((i) => i.kind === 'ask' && i.taskId === runningTask.taskId && !i.answer) as Extract<Item, { kind: 'ask' }> | undefined)
    : undefined

  return { chats: state.chats, active, runningTask, pendingAsk, dispatch }
}
