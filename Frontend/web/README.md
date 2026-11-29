# Browser for Blind: web client

React + TypeScript + Vite app with two pages:

- `/`: product (SaaS) landing page
- `/app`: the assistant, where the user talks or types a task and the agent's progress and answers are shown and spoken

3D scenes use three.js via `@react-three/fiber` and are lazy-loaded so the text renders first. They are hidden from screen readers, pause when off-screen, and render as stills when the OS asks for reduced motion.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build
```

Copy `.env.example` to `.env` to point at the agent server. Without a server the assistant runs in **demo mode** with scripted replies.

## Server contract

The client talks to the Python server over one WebSocket. Message types are defined in [`src/lib/protocol.ts`](src/lib/protocol.ts):

| Direction | Type | Purpose |
|---|---|---|
| client → server | `task` | start a task from what the user said |
| client → server | `reply` | answer a question the agent asked |
| client → server | `stop` | stop the running task |
| server → client | `ready` | socket is ready |
| server → client | `step` | one browser action, in plain language |
| server → client | `frame` | screenshot for the live view (data URL) |
| server → client | `say` | narration mid-task |
| server → client | `ask` | agent needs a yes/no before continuing (payments, sending…) |
| server → client | `done` | final answer to read aloud |
| server → client | `error` | something went wrong |

## Accessibility

- Voice input (Web Speech API, Chrome/Edge) and spoken replies with adjustable speed
- Earcons for listening / done / question / error
- Shortcuts: `Alt+M` talk, `Esc` stop, `Alt+R` repeat last reply, `Alt+N` new task
- With "Read replies aloud" off, replies go to the screen reader through a live region instead
