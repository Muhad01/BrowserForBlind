'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function ContactView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="cb-contact" data-theme={vals.theme} id="top" style={{ position: "relative" }}>
        <header style={{ position: "absolute", top: "0", left: "0", right: "0", zIndex: "20", background: "transparent" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 24px", minHeight: "72px", paddingBlock: "12px" }}>
            <Link href="/" aria-label="CIGHT-BROWSER home" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
                <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
              </svg>
              {" "}
              <span style={{ fontWeight: "700", fontSize: "17px", letterSpacing: "-0.01em" }}>CIGHT-BROWSER</span>
            </Link>
            <nav id="primary-nav" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setMenuOpen(false); }} style={{ display: "flex", alignItems: "center", gap: "22px" }}>
              <Link className="nav-link" href="/#features">Features</Link>
              {" "}
              <Link className="nav-link" href="/#how">How it works</Link>
              {" "}
              <Link className="nav-link" href="/#safety">Safety</Link>
              {" "}
              <Link className="nav-link" href="/#technology">Technology</Link>
              {" "}
              <Link className="nav-link" href="/#pricing">Pricing</Link>
              {" "}
              <Link className="nav-link" href="/#faq">FAQ</Link>
              {" "}
              <Link className="nav-link" href="/contact" aria-current="page">Contact</Link>
              <Link className="btn btn-outline menu-cta" href="/sign-in">Sign in</Link>
              <Link className="btn btn-primary menu-cta" href="/sign-up">Get started</Link>
            </nav>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button className="icon-btn" type="button" aria-label={vals.themeLabel} onClick={vals.toggleTheme}>
                {vals.isDark && (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
                    </svg>
                  </>
                )}
                {vals.isLight && (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>
                    </svg>
                  </>
                )}
              </button>
              {" "}
              <Link className="btn btn-outline hdr-cta" href="/sign-in">Sign in</Link>
              {" "}
              <Link className="btn btn-primary hdr-cta" href="/sign-up">Get started</Link>
              <button className="icon-btn menu-btn" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {menuOpen ? <path d="M6 6l12 12M18 6L6 18"></path> : <path d="M4 7h16M4 12h16M4 17h16"></path>}
                </svg>
              </button>
            </div>
          </div>
        </header>
        <main>
          <section className="hero" aria-labelledby="contact-title" style={{ position: "relative", padding: "168px 0 56px", overflow: "hidden" }}>
            <div className="hero-bg" aria-hidden="true"></div>
            <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "18px", maxWidth: "1220px" }}>
              <nav className="h-in" aria-label="Breadcrumb">
                <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", gap: "8px", fontSize: "14px", color: "var(--muted)" }}>
                  <li>
                    <Link className="link" href="/">Home</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page">Contact</li>
                </ol>
              </nav>
              <p className="eyebrow h-in d1">Contact us</p>
              <h1 id="contact-title" className="h-in d2" style={{ margin: "0", maxWidth: "820px", fontSize: "clamp(40px, 6vw, 72px)", lineHeight: "1.02", letterSpacing: "-0.04em", fontWeight: "600", textWrap: "balance" }}>Talk to the team behind <span style={{ color: "var(--accent-text)" }}>CIGHT-BROWSER.</span></h1>
              <p className="h-in d3" style={{ margin: "0", maxWidth: "620px", fontSize: "clamp(18px, 2vw, 20px)", color: "var(--muted)" }}>Questions, feedback on accessibility, a problem to report, or interest in helping us test — write to us, or dictate your message with your voice.</p>
            </div>
          </section>
          <section aria-label="Contact form and details" style={{ padding: "0 0 96px" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "flex-start" }}>
              <div className="card h-in d4" style={{ flex: "3 1 560px", minWidth: "0", padding: "clamp(24px, 4vw, 44px)", boxShadow: "var(--shadow)" }}>
                {vals.isForm && (
                  <>
                    <form aria-labelledby="form-title" style={{ display: "flex", flexDirection: "column", gap: "26px" }} onSubmit={vals.submit} noValidate>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h2 id="form-title" style={{ margin: "0", fontSize: "24px", fontWeight: "600", letterSpacing: "-0.02em" }}>Send us a message</h2>
                        <p style={{ margin: "0", color: "var(--muted)", fontSize: "15px" }}>All fields are required unless marked optional.</p>
                      </div>
                      {vals.hasErrors && (
                        <div role="alert" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "14px 16px", borderRadius: "12px", background: "var(--err-bg)", border: "1px solid var(--err)" }}>
                          <strong>Please check the form:</strong>
                          <ul style={{ margin: "0", paddingLeft: "20px" }}>
                            {vals.errors.map((e: string) => <li key={e}>{e}</li>)}
                          </ul>
                        </div>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "20px" }}>
                        <div className="field-wrap">
                          <label htmlFor="c-name">Your name</label>
                          <input id="c-name" name="name" className="field" type="text" autoComplete="name" defaultValue={vals.defaultName} key={"n" + vals.defaultName} />
                        </div>
                        <div className="field-wrap">
                          <label htmlFor="c-email">Email</label>
                          <input id="c-email" name="email" className="field" type="email" autoComplete="email" placeholder="you@example.com" defaultValue={vals.defaultEmail} key={"e" + vals.defaultEmail} />
                        </div>
                      </div>
                      <fieldset style={{ margin: "0", padding: "0", border: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <legend className="legend" id="topic-label" style={{ marginBottom: "12px" }}>What’s it about?</legend>
                        <div role="radiogroup" aria-labelledby="topic-label" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                          {(vals.topics || []).map((t: any, _i0: number) => (
                            <Fragment key={_i0}>
                              <button className="topic" type="button" role="radio" aria-checked={t.on} onClick={t.pick}><span className="dot" aria-hidden="true"></span>{t.label}</button>
                            </Fragment>
                          ))}
                        </div>
                      </fieldset>
                      <div className="field-wrap">
                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                          <label htmlFor="c-msg">Message</label>
                          {" "}
                          <button className="dictate" type="button" aria-pressed={vals.dictating} onClick={vals.toggleDictate}><span className="m" aria-hidden="true"> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg> </span>{vals.dictateLabel}{vals.isDictating && ( <> <span className="wave" aria-hidden="true"> <i style={{ height: "8px" }}></i> <i style={{ height: "16px" }}></i> <i style={{ height: "11px" }}></i> <i style={{ height: "18px" }}></i> <i style={{ height: "9px" }}></i> </span> </> )}</button>
                        </div>
                        <textarea id="c-msg" name="message" className="field" aria-describedby="msg-hint" placeholder={vals.msgPlaceholder} value={vals.msg} onChange={vals.onMsg} />
                        <span id="msg-hint" role="status" aria-live="polite" style={{ fontSize: "14px", color: "var(--muted)" }}>{vals.msgHint}</span>
                      </div>
                      <fieldset style={{ margin: "0", padding: "0", border: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <legend className="legend" id="reply-label" style={{ marginBottom: "12px" }}>How should we reply?</legend>
                        <div role="radiogroup" aria-labelledby="reply-label" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                          <button className="topic" type="button" role="radio" aria-checked={vals.replyEmail} onClick={vals.pickEmail}><span className="dot" aria-hidden="true"></span>By email</button>
                          {" "}
                          <button className="topic" type="button" role="radio" aria-checked={vals.replyPhone} onClick={vals.pickPhone}><span className="dot" aria-hidden="true"></span>By phone call</button>
                        </div>
                        {vals.isPhone && (
                          <>
                            <div className="field-wrap pop" style={{ maxWidth: "360px" }}>
                              <label htmlFor="c-phone">Phone number</label>
                              <input id="c-phone" name="phone" className="field" type="tel" autoComplete="tel" />
                            </div>
                          </>
                        )}
                      </fieldset>
                      <label style={{ display: "flex", alignItems: "flex-start", gap: "12px", minHeight: "44px", cursor: "pointer" }}>
                        <input type="checkbox" style={{ width: "22px", height: "22px", margin: "1px 0 0", accentColor: "var(--accent)", flexShrink: "0" }} />
                        <span>I agree that the team may use my message to reply to me and improve the project. <span style={{ color: "var(--muted)" }}>(optional)</span></span>
                      </label>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
                        <button className="btn btn-primary btn-lg" type="submit">Send message<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></button>
                        {" "}
                        <span style={{ fontSize: "14px", color: "var(--muted)" }}>We never share your details outside the project team.</span>
                      </div>
                    </form>
                  </>
                )}
                {vals.isSent && (
                  <>
                    <div className="pop" role="status" aria-live="polite" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px", padding: "24px 0" }}>
                      <span style={{ width: "64px", height: "64px", borderRadius: "50%", background: "var(--ok-bg)", display: "grid", placeItems: "center" }}>
                        <svg className="check-draw" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7"></path>
                        </svg>
                      </span>
                      <h2 style={{ margin: "0", fontSize: "30px", fontWeight: "600", letterSpacing: "-0.02em" }}>Thanks — your message is on its way.</h2>
                      <p style={{ margin: "0", fontSize: "18px", maxWidth: "520px" }}>We’ve received your message about <strong>{vals.topicLabel}</strong>. The team will reply {vals.replyVia}.</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "6px" }}>
                        <Link className="btn btn-primary" href="/">Back to home</Link>
                        {" "}
                        <button className="btn btn-ghost" type="button" onClick={vals.reset}>Send another message</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <aside aria-label="Other ways to reach us" className="stagger" style={{ flex: "2 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="card lift" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                      <path d="M3 7l9 6 9-6"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                    <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Email the team</h3>
                    <a className="link" href="#" style={{ overflowWrap: "anywhere" }}>[project email address]</a>
                    <span style={{ fontSize: "14px", color: "var(--muted)" }}>We aim to reply within [response time].</span>
                  </div>
                </div>
                <div className="card lift" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"></path>
                      <circle cx="12" cy="9.5" r="2.5"></circle>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Where we are</h3>
                    <address style={{ fontStyle: "normal", color: "var(--muted)", fontSize: "15px" }}>[Company address]<br />[City, Country]</address>
                  </div>
                </div>
                <div className="card lift" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 21V8l9-5 9 5v13"></path>
                      <path d="M9 21v-6h6v6M3 21h18"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Organisations &amp; partners</h3>
                    <span style={{ color: "var(--muted)", fontSize: "15px" }}>Bringing CIGHT-BROWSER to a school, charity or workplace? Choose “Organisations” in the form and we’ll set up a call.</span>
                  </div>
                </div>
                <div className="card lift" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "12px", background: "var(--tint)", borderColor: "var(--tint-line)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".06em", textTransform: "uppercase", color: "var(--accent-text)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"></path> </svg>Help shape it</span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "600" }}>Interested in taking part in testing?</h3>
                  <p style={{ margin: "0", fontSize: "15px" }}>If you’re blind or have low vision and would like to try CIGHT-BROWSER and tell us what works, pick “Take part in testing” and we’ll be in touch.</p>
                  <button className="btn btn-ghost" type="button" onClick={vals.pickTesting} style={{ alignSelf: "flex-start" }}>Choose this topic</button>
                </div>
              </aside>
            </div>
          </section>
          <section aria-labelledby="quick-title" style={{ padding: "80px 0 104px", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "40px 80px" }}>
              <div className="reveal" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <p className="eyebrow">Before you write</p>
                <h2 id="quick-title" style={{ margin: "0", fontSize: "clamp(28px, 3.4vw, 40px)", lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "600" }}>Your question may already be answered.</h2>
              </div>
              <div className="reveal" style={{ flex: "2 1 480px", minWidth: "0", display: "flex", flexDirection: "column" }}>
                <Link className="qa" href="/#faq">Does it replace my screen reader?<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                {" "}
                <Link className="qa" href="/#faq">What do I need to use it?<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                {" "}
                <Link className="qa" href="/#faq">How are my passwords handled?<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                {" "}
                <Link className="qa" href="/#faq" style={{ borderBottom: "1px solid var(--border)" }}>Does it work on every website?<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
              </div>
            </div>
          </section>
        </main>
        <footer style={{ borderTop: "1px solid var(--border)", padding: "40px 0" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", fontSize: "14px", color: "var(--muted)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text)" }}>
              <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
                <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
              </svg>
              <span style={{ fontWeight: "700" }}>CIGHT-BROWSER</span>
            </div>
            <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
              <Link className="nav-link" href="/" style={{ padding: "2px 0" }}>Home</Link>
              <Link className="nav-link" href="/#features" style={{ padding: "2px 0" }}>Features</Link>
              <Link className="nav-link" href="/sign-in" style={{ padding: "2px 0" }}>Sign in</Link>
              <Link className="nav-link" href="/sign-up" style={{ padding: "2px 0" }}>Create account</Link>
            </nav>
            <span>© 2026 CIGHT-BROWSER. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </>
  );
}
