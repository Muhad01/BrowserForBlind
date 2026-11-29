/**
 * Wire protocol between the web client and the Python agent server.
 *
 * Transport: one WebSocket per signed-in user at `VITE_AGENT_WS_URL`
 * (default ws://localhost:8000/ws/agent). Every frame is a JSON object with a
 * `type` field. The server owns the browser; the client only sends what the
 * user said and renders/narrates what comes back.
 */

// ---------- client → server ----------

/** Start a new task from what the user typed or said. */
export type TaskMessage = { type: 'task'; taskId: string; text: string }
/** Answer a question the agent asked (see AskMessage). */
export type ReplyMessage = { type: 'reply'; taskId: string; text: string }
/** Stop the running task immediately. */
export type StopMessage = { type: 'stop'; taskId: string }

export type ClientMessage = TaskMessage | ReplyMessage | StopMessage

// ---------- server → client ----------

/** Sent once after the socket opens. */
export type ReadyMessage = { type: 'ready'; sessionId: string }
/** One browser action the agent performed, in plain language. */
export type StepMessage = {
  type: 'step'
  taskId: string
  step: number
  /** Short human sentence, e.g. "Opening gmail.com". Read aloud when verbose narration is on. */
  action: string
  url?: string
}
/** Latest screenshot of the agent's browser, for sighted helpers. */
export type FrameMessage = { type: 'frame'; taskId: string; image: string; url?: string }
/** Narration meant to be spoken to the user mid-task. */
export type SayMessage = { type: 'say'; taskId: string; text: string }
/** The agent needs the user to decide something (e.g. confirm a payment) before continuing. */
export type AskMessage = { type: 'ask'; taskId: string; question: string; options?: string[] }
/** The task finished. `text` is the final answer to read to the user. */
export type DoneMessage = { type: 'done'; taskId: string; success: boolean; text: string }
export type ErrorMessage = { type: 'error'; taskId?: string; message: string }

export type ServerMessage = ReadyMessage | StepMessage | FrameMessage | SayMessage | AskMessage | DoneMessage | ErrorMessage
