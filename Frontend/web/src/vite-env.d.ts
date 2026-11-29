/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** WebSocket URL of the agent server, e.g. ws://localhost:8000/ws/agent */
  readonly VITE_AGENT_WS_URL?: string
}
