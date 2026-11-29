import type { ClientMessage, ServerMessage } from './protocol'

type Step = { action: string; url?: string }
type Script = {
  match: RegExp
  steps: Step[]
  say?: string
  /** If set, the agent pauses after the steps and asks the user to confirm. */
  ask?: { question: string; yes: { steps: Step[]; text: string }; no: string }
  text: string
}

const SCRIPTS: Script[] = [
  {
    match: /\b(e-?mail|inbox|gmail|mail)\b/i,
    steps: [
      { action: 'Opening Gmail', url: 'https://mail.google.com' },
      { action: 'You are already signed in, opening the inbox', url: 'https://mail.google.com/mail/u/0/#inbox' },
      { action: 'Reading the three newest unread messages', url: 'https://mail.google.com/mail/u/0/#inbox' },
    ],
    say: 'You have three unread emails. Reading the newest one.',
    text: 'You have 3 unread emails. The newest is from Ayesha Khan, sent 20 minutes ago, subject "Project meeting moved to Thursday". She says the review is now Thursday at 2 pm in Lab 4 and asks you to bring the demo. Would you like me to reply, or read the next one?',
  },
  {
    match: /\b(weather|temperature|rain|forecast)\b/i,
    steps: [
      { action: 'Searching for the weather forecast', url: 'https://www.google.com/search?q=weather' },
      { action: 'Reading today’s forecast', url: 'https://www.google.com/search?q=weather' },
    ],
    text: 'Right now it is 27 degrees and sunny in Islamabad. Later today it reaches 31, with a 10 percent chance of rain. Tonight it cools down to 18 degrees.',
  },
  {
    match: /\b(news|headline|headlines)\b/i,
    steps: [
      { action: 'Opening BBC News', url: 'https://www.bbc.com/news' },
      { action: 'Collecting the top headlines', url: 'https://www.bbc.com/news' },
    ],
    text: 'Here are the top three headlines. One: global leaders meet to agree on new climate finance targets. Two: a new study links regular walking to better sleep. Three: the national cricket team wins its series opener by six wickets. Should I read any of these stories in full?',
  },
  {
    match: /\b(book|ticket|order|buy|purchase|pay)\b/i,
    steps: [
      { action: 'Opening the booking website', url: 'https://tickets.example.com' },
      { action: 'Searching for Saturday’s options', url: 'https://tickets.example.com/search?day=sat' },
      { action: 'Choosing the cheapest seat that matches', url: 'https://tickets.example.com/checkout' },
    ],
    ask: {
      question: 'I found one seat for Saturday at 7 pm for 1,200 rupees, using your saved card ending in 4421. Should I pay and book it?',
      yes: {
        steps: [
          { action: 'Confirming the payment', url: 'https://tickets.example.com/checkout/pay' },
          { action: 'Saving the booking confirmation', url: 'https://tickets.example.com/confirmation' },
        ],
        text: 'Done. Your seat is booked for Saturday at 7 pm. The confirmation number is K 7 4 2 9, and a copy has been sent to your email.',
      },
      no: 'Okay, I have not paid for anything. The booking was cancelled before checkout.',
    },
    text: '',
  },
]

const FALLBACK = (q: string): Script => ({
  match: /.*/,
  steps: [
    { action: `Searching the web for "${q}"`, url: `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
    { action: 'Opening the most relevant result', url: 'https://en.wikipedia.org' },
    { action: 'Reading the main content of the page', url: 'https://en.wikipedia.org' },
  ],
  text: `This is demo mode, so I can't browse for real yet. When the browser server is running I would search for "${q}", open the best result, and read you a short summary.`,
})

const isYes = (t: string) => /^(y|yes|yeah|yep|sure|ok|okay|go ahead|confirm|do it|pay)\b/i.test(t.trim())

/** A scripted stand-in for the agent server, used when the server isn't reachable. */
export class DemoAgent {
  private timers: number[] = []
  private pending: Map<string, Script> = new Map()
  private stepNo: Map<string, number> = new Map()
  private emit: (m: ServerMessage) => void

  constructor(emit: (m: ServerMessage) => void) {
    this.emit = emit
    this.later(150, () => this.emit({ type: 'ready', sessionId: 'demo' }))
  }

  handle(msg: ClientMessage) {
    if (msg.type === 'stop') {
      this.clear()
      this.pending.delete(msg.taskId)
      this.emit({ type: 'done', taskId: msg.taskId, success: false, text: 'Stopped. I won’t do anything else on that task.' })
      return
    }
    if (msg.type === 'reply') {
      const script = this.pending.get(msg.taskId)
      this.pending.delete(msg.taskId)
      if (!script?.ask) return
      if (isYes(msg.text)) this.run(msg.taskId, script.ask.yes.steps, () => this.done(msg.taskId, script.ask!.yes.text))
      else this.later(600, () => this.done(msg.taskId, script.ask!.no))
      return
    }
    const script = SCRIPTS.find((s) => s.match.test(msg.text)) ?? FALLBACK(msg.text.trim())
    this.stepNo.set(msg.taskId, 0)
    this.run(msg.taskId, script.steps, () => {
      if (script.say) this.emit({ type: 'say', taskId: msg.taskId, text: script.say })
      if (script.ask) {
        this.pending.set(msg.taskId, script)
        this.later(500, () => this.emit({ type: 'ask', taskId: msg.taskId, question: script.ask!.question, options: ['Yes, pay', 'No, cancel'] }))
      } else {
        this.later(900, () => this.done(msg.taskId, script.text))
      }
    })
  }

  dispose() {
    this.clear()
  }

  private run(taskId: string, steps: Step[], then: () => void) {
    let at = 500
    for (const s of steps) {
      this.later(at, () => {
        const n = (this.stepNo.get(taskId) ?? 0) + 1
        this.stepNo.set(taskId, n)
        this.emit({ type: 'step', taskId, step: n, action: s.action, url: s.url })
      })
      at += 1100 + Math.random() * 700
    }
    this.later(at, then)
  }

  private done(taskId: string, text: string) {
    this.emit({ type: 'done', taskId, success: true, text })
  }

  private later(ms: number, fn: () => void) {
    this.timers.push(window.setTimeout(fn, ms))
  }

  private clear() {
    this.timers.forEach((t) => window.clearTimeout(t))
    this.timers = []
  }
}
