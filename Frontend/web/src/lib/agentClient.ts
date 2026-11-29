import type { ClientMessage, ServerMessage } from './protocol'
import { DemoAgent } from './demoAgent'

export type ConnectionMode = 'connecting' | 'live' | 'demo' | 'reconnecting'

export interface AgentConnection {
  send(msg: ClientMessage): void
  close(): void
}

const WS_URL = import.meta.env.VITE_AGENT_WS_URL ?? 'ws://localhost:8000/ws/agent'
const CONNECT_TIMEOUT_MS = 2500

/**
 * Connects to the agent server. If the server can't be reached on the first
 * attempt we fall back to a local scripted agent (demo mode) that speaks the
 * same protocol. Once a live connection has been made, drops are retried.
 */
export function connectAgent(onMessage: (m: ServerMessage) => void, onMode: (m: ConnectionMode) => void): AgentConnection {
  let ws: WebSocket | null = null
  let demo: DemoAgent | null = null
  let everOpened = false
  let closed = false
  let retry = 0
  let timer: number | undefined

  const fallBackToDemo = () => {
    if (closed || demo) return
    ws?.close()
    ws = null
    demo = new DemoAgent(onMessage)
    onMode('demo')
  }

  const open = () => {
    onMode(everOpened ? 'reconnecting' : 'connecting')
    let socket: WebSocket
    try {
      socket = new WebSocket(WS_URL)
    } catch {
      fallBackToDemo()
      return
    }
    ws = socket
    const timeout = window.setTimeout(() => {
      if (socket.readyState !== WebSocket.OPEN && !everOpened) fallBackToDemo()
    }, CONNECT_TIMEOUT_MS)

    socket.onopen = () => {
      window.clearTimeout(timeout)
      everOpened = true
      retry = 0
      onMode('live')
    }
    socket.onmessage = (e) => {
      try {
        onMessage(JSON.parse(e.data) as ServerMessage)
      } catch {
        // Ignore malformed frames rather than tearing down the session.
      }
    }
    socket.onclose = () => {
      window.clearTimeout(timeout)
      if (closed || demo || ws !== socket) return
      if (!everOpened) return fallBackToDemo()
      retry += 1
      onMode('reconnecting')
      timer = window.setTimeout(open, Math.min(15000, 1000 * 2 ** retry))
    }
  }

  open()

  return {
    send(msg) {
      if (demo) return demo.handle(msg)
      if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg))
      else onMessage({ type: 'error', taskId: 'taskId' in msg ? msg.taskId : undefined, message: 'Not connected to the browser server yet. Please try again in a moment.' })
    },
    close() {
      closed = true
      window.clearTimeout(timer)
      ws?.close()
      demo?.dispose()
    },
  }
}
