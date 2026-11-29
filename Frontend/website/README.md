# CIGHT-BROWSER website (frontend only)

Next.js 15 (App Router) build of the CIGHT-BROWSER design. It is fully interactive but **not connected to any backend**:

- `lib/store.ts` – local data store (accounts, sessions, tasks, settings, contact messages) saved in `localStorage` under `cight-data-v2`. Swap these functions for API calls when the backend is ready.
- `lib/agent.ts` – a simulated assistant. Commands are turned into step-by-step plans that run on timers, pause for approvals (`/confirm`) and human-only checks (`/intervention`), and can fail or be stopped.
- `lib/speech.ts` – the browser's own Web Speech API for the microphone and read-aloud (Chrome/Edge). Falls back to typing when unavailable.

Demo sign-in: **demo@cight.app / demo1234**, or press "Continue with demo account". Settings → "Reset demo data" restores the example content.

Commands to try on the assistant page: “Find a black backpack under $50 and add the cheapest to my cart”, “Buy a water bottle under $20”, “Delete the old items from my wishlist”, “Update my delivery address”, “Sign in to the demo store”, “Read me about the Mughal Empire”, “What’s on this page?”, “Find the next train to Lahore” (fails on purpose), “stop”, “repeat”.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Screen |
| --- | --- |
| `/` | Landing page |
| `/sign-in`, `/sign-up`, `/recovery` | Account access |
| `/contact` | Contact us |
| `/dashboard` | Voice workspace |
| `/sessions` | Browser sessions |
| `/history` | Task history |
| `/task-detail` | Task details |
| `/describe` | Describe page |
| `/confirm` | Sensitive action confirmation |
| `/intervention` | Direct user intervention (CAPTCHA / security code) |
| `/settings` | Settings |

The theme toggle (light/dark) is remembered in `localStorage` under `cight-theme`.

Design preview states can be selected with query parameters, for example:

- `/?theme=dark`
- `/dashboard?voiceState=idle|listening|processing|speaking|micError`
- `/confirm?action=submitForm|purchase|sendMessage|deleteData`
- `/intervention?kind=captcha|mfa`
- `/history?filter=completed|failed|cancelled`
- `/task-detail?outcome=completed|failed|cancelled`
- `/sign-in?showError=true`

## Structure

- `app/<route>/view.tsx` – page markup (client component)
- `app/<route>/view.css` – page styles, scoped under `.cb-<page>`
- `app/<route>/logic.js` – page state and interactions (`renderVals()`)
- `components/sidebar/` – shared app sidebar
- `lib/dc.ts` – small hook that runs each page's logic class as React state
