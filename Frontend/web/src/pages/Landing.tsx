import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'
import {
  ArrowRight,
  CheckIcon,
  CloseIcon,
  DevicesIcon,
  GlobeIcon,
  HandIcon,
  KeyIcon,
  KeyboardIcon,
  MenuIcon,
  MicIcon,
  ShieldIcon,
  SpeakerIcon,
} from '../components/icons'
import { Icon3D, SparkStage } from '../three/lazy'
import { useTilt } from '../lib/useTilt'
import './landing.css'

const NAV = [
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

const EXAMPLES = [
  'Read my latest email',
  'What’s the weather tomorrow?',
  'Book a train ticket for Saturday',
  'Read me today’s top headlines',
  'Pay my electricity bill',
  'Find a recipe for daal chawal',
  'Check my bank balance',
  'Reply to Ayesha: see you Thursday',
]

export default function Landing() {
  useEffect(() => {
    document.title = 'Browser for Blind — the web, spoken'
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Marquee />
        <HowItWorks />
        <Features />
        <Showcase />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}

function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <Logo />
        <nav aria-label="Main" className="nav-links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          <Link to="/app" className="btn btn-ghost btn-sm nav-signin">
            Sign in
          </Link>
          <Link to="/app" className="btn btn-sm">
            Start talking
          </Link>
          <button
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Main" className="mobile-nav" hidden={!open}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <Link to="/app" className="btn">
          Start talking
        </Link>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot live" aria-hidden="true" /> Voice-first AI browser
          </p>
          <h1 id="hero-title">
            The web, <em>spoken.</em>
          </h1>
          <p className="lede">
            Say what you want to do. An AI agent opens the pages, clicks the buttons and fills in the forms for you, then tells you what it found.
            You don’t have to look at the screen.
          </p>
          <div className="hero-actions">
            <Link to="/app" className="btn btn-lg">
              <MicIcon /> Start talking. It’s free
            </Link>
            <a href="#how" className="btn btn-ghost btn-lg">
              See how it works
            </a>
          </div>
          <ul className="hero-proof" aria-label="Highlights">
            <li>
              <CheckIcon /> Built to work alongside screen readers
            </li>
            <li>
              <CheckIcon /> Asks before paying or sending
            </li>
            <li>
              <CheckIcon /> Desktop &amp; Android
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <SparkStage className="hero-stage" distance={7} fallback={<HeroFallback />} />
          <div className="bubble bubble-user" aria-hidden="true">
            <MicIcon /> “Read my latest email”
          </div>
          <div className="bubble bubble-step" aria-hidden="true">
            <span className="spinner" /> Opening Gmail…
          </div>
          <div className="bubble bubble-agent" aria-hidden="true">
            <SpeakerIcon /> “You have 3 unread emails. The newest is from Ayesha…”
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroFallback() {
  return (
    <div className="scene-fallback">
      <svg viewBox="0 0 100 100" width="60%" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="50" y1="50" x2="50" y2={i % 2 ? 18 : 8} stroke="currentColor" strokeWidth="7" strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />
        ))}
      </svg>
    </div>
  )
}

function Marquee() {
  const row = EXAMPLES.map((e) => (
    <span key={e} className="marquee-item">
      “{e}”
    </span>
  ))
  return (
    <section className="marquee" aria-label="Things you can say">
      <ul className="visually-hidden">
        {EXAMPLES.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
    </section>
  )
}

function SectionHead({ eyebrow, title, children, id }: { eyebrow: string; title: ReactNode; children?: ReactNode; id: string }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </div>
  )
}

const STEPS = [
  {
    icon: 'mic' as const,
    fallback: <MicIcon />,
    title: 'Say it',
    body: 'Press one key or tap the big button and talk normally, for example “Pay my electricity bill.” If you’d rather type, you can.',
  },
  {
    icon: 'globe' as const,
    fallback: <GlobeIcon />,
    title: 'It browses for you',
    body: 'Our server opens a real Chrome browser for you. The agent reads the page, clicks, types and moves between sites until the task is done.',
  },
  {
    icon: 'speaker' as const,
    fallback: <SpeakerIcon />,
    title: 'Hear it back',
    body: 'You hear short updates while it works and a clear answer at the end. Before anything that matters, like paying or sending, it stops and asks you.',
  },
]

function HowItWorks() {
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="container">
        <SectionHead id="how-title" eyebrow="How it works" title={<>Three steps. No screen needed.</>}>
          You talk to it the way you’d ask a friend sitting next to you. The agent does the clicking.
        </SectionHead>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <StepCard key={s.title} index={i + 1} {...s} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function StepCard({ index, icon, fallback, title, body }: (typeof STEPS)[number] & { index: number }) {
  const [active, setActive] = useState(false)
  const tilt = useTilt(6)
  return (
    <li
      className="step-card tilt"
      {...tilt}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={(e) => {
        setActive(false)
        tilt.onPointerLeave(e)
      }}
    >
      <div className="step-visual">
        <Icon3D kind={icon} active={active} fallback={<div className="scene-fallback icon-fallback">{fallback}</div>} />
        <span className="step-num" aria-hidden="true">
          0{index}
        </span>
      </div>
      <h3>
        <span className="visually-hidden">Step {index}: </span>
        {title}
      </h3>
      <p>{body}</p>
    </li>
  )
}

const FEATURES = [
  { icon: <MicIcon />, title: 'Voice in, voice out', body: 'You can do everything by talking. Spoken replies come at a speed you choose, and short sounds tell you when it’s listening, working or done.' },
  { icon: <HandIcon />, title: 'Asks before it acts', body: 'Before it pays, sends a message or deletes anything, the agent stops and asks you. A plain “yes” or “no” is enough.' },
  { icon: <KeyIcon />, title: 'Stays signed in', body: 'Each person gets their own browser profile on the server, so the sites you use stay logged in between sessions.' },
  { icon: <KeyboardIcon />, title: 'Made for the keyboard', body: 'Every control can be reached with the keyboard and has a clear label. Shortcuts start the microphone, stop a task and start a new chat.' },
  { icon: <DevicesIcon />, title: 'Light clients', body: 'The browsing happens on the server. Your phone or laptop only handles your voice, so older devices work fine.' },
  { icon: <ShieldIcon />, title: 'Private by default', body: 'Your passwords never go to the AI model, and you can see and delete your history whenever you like.' },
]

function Features() {
  return (
    <section id="features" className="section section-sunk" aria-labelledby="features-title">
      <div className="container">
        <SectionHead id="features-title" eyebrow="Features" title={<>Built for people who use the web by ear.</>}>
          It isn’t a screen reader with extras added on. It was designed from the beginning for people who can’t see the screen.
        </SectionHead>
        <ul className="features">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function FeatureCard({ icon, title, body }: (typeof FEATURES)[number]) {
  const tilt = useTilt(10)
  return (
    <li className="feature-card tilt" {...tilt}>
      <span className="feature-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{body}</p>
    </li>
  )
}

function Showcase() {
  return (
    <section className="section" aria-labelledby="showcase-title">
      <div className="container showcase">
        <div>
          <SectionHead id="showcase-title" eyebrow="Safety first" title={<>It checks with you before anything you can’t undo.</>}>
            The agent works on its own, but it doesn’t make decisions for you. Before a payment, a sent message or a deleted file, it stops,
            tells you exactly what it’s about to do and waits for your answer.
          </SectionHead>
          <Link to="/app" className="btn btn-ghost">
            Try it in the demo <ArrowRight />
          </Link>
        </div>
        <figure className="transcript" aria-label="Example conversation">
          <div className="t-row t-user">
            <span className="t-who">You</span>
            <p>Book me a ticket for the Saturday evening show.</p>
          </div>
          <div className="t-steps" aria-label="Agent steps">
            <span>
              <CheckIcon /> Opened tickets.example.com
            </span>
            <span>
              <CheckIcon /> Found Saturday, 7 pm
            </span>
            <span>
              <CheckIcon /> Picked the cheapest seat
            </span>
          </div>
          <div className="t-row t-agent t-ask">
            <span className="t-who">Agent</span>
            <p>One seat for Saturday at 7 pm costs 1,200 rupees, paid with your card ending in 4421. Should I pay and book it?</p>
            <div className="t-choices" aria-hidden="true">
              <span className="chip chip-primary">Yes, pay</span>
              <span className="chip">No, cancel</span>
            </div>
          </div>
          <div className="t-row t-user">
            <span className="t-who">You</span>
            <p>Yes.</p>
          </div>
          <div className="t-row t-agent">
            <span className="t-who">Agent</span>
            <p>Done. Your confirmation number is K7429. I’ve also emailed you a copy.</p>
          </div>
        </figure>
      </div>
    </section>
  )
}

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    per: 'forever',
    blurb: 'Free for anyone using it on their own.',
    features: ['30 tasks a day', 'Voice and keyboard control', 'One saved browser profile', 'Desktop and Android apps'],
    cta: 'Start for free',
    featured: false,
  },
  {
    name: 'Plus',
    price: '$5',
    per: 'per month',
    blurb: 'For people who use it every day.',
    features: ['Unlimited tasks', 'Faster, smarter agent', 'Up to 5 browser profiles', 'Longer tasks with many steps', 'Priority support'],
    cta: 'Get Plus',
    featured: true,
  },
  {
    name: 'Organisations',
    price: 'Custom',
    per: 'per seat',
    blurb: 'For schools, NGOs and workplaces.',
    features: ['Everything in Plus', 'Central admin and billing', 'Training for staff and learners', 'Option to host on your own server'],
    cta: 'Contact us',
    featured: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="section section-sunk" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHead id="pricing-title" eyebrow="Pricing" title={<>Simple plans. Free to start.</>}>
          Nobody should have to pay to read their own email. The free plan covers everyday use.
        </SectionHead>
        <ul className="plans">
          {PLANS.map((p) => (
            <li key={p.name} className={`plan${p.featured ? ' plan-featured' : ''}`}>
              {p.featured && <span className="plan-badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="plan-blurb">{p.blurb}</p>
              <p className="plan-price">
                <span className="plan-amount">{p.price}</span> <span className="plan-per">{p.per}</span>
              </p>
              <Link to="/app" className={`btn${p.featured ? '' : ' btn-ghost'}`} aria-label={`${p.cta}: ${p.name} plan`}>
                {p.cta}
              </Link>
              <ul className="plan-features">
                {p.features.map((f) => (
                  <li key={f}>
                    <CheckIcon /> {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const FAQS = [
  {
    q: 'Do I need a screen reader to use it?',
    a: 'No. Browser for Blind talks to you through its own voice. If you already use NVDA, JAWS, VoiceOver or TalkBack, every part of the app is labelled so you can keep using it. You can also turn off the app’s voice so the two don’t talk over each other.',
  },
  {
    q: 'Which websites does it work on?',
    a: 'Most of them. It uses a real Chrome browser, so email, banking, shopping, government forms and news sites all work. Some sites block automated browsers. When that happens, the agent tells you.',
  },
  {
    q: 'Can it spend my money without asking?',
    a: 'No. Paying, sending a message, posting or deleting always needs you to say yes first. You can stop any task at any moment by pressing Escape or saying “stop”.',
  },
  {
    q: 'What happens to my passwords?',
    a: 'They’re kept inside your own browser profile on the server, the same way Chrome remembers them. They are never sent to the AI model. You can sign out of a site, or delete your whole profile, at any time.',
  },
  {
    q: 'Which languages are supported?',
    a: 'English for now. Urdu voice input and replies are next on the roadmap.',
  },
]

function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <SectionHead id="faq-title" eyebrow="FAQ" title={<>Questions, answered.</>} />
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>
                <span>{f.q}</span>
                <PlusIcon2 />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

const PlusIcon2 = () => (
  <svg className="faq-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
)

function FinalCta() {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-band">
          <SparkStage className="cta-stage" mood="speaking" rays={10} followPointer={false} />
          <div className="cta-copy">
            <h2 id="cta-title">What would you like to do on the web today?</h2>
            <p>Open the assistant and say it. No account needed to try the demo.</p>
            <Link to="/app" className="btn btn-lg btn-light">
              <MicIcon /> Open the assistant
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p className="footer-note">A Final Year Project by Muhad01. The agent is built on the open-source browser-use library.</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <Link to="/app">Assistant</Link>
        </nav>
      </div>
    </footer>
  )
}
