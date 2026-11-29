'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function MainView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="cb-home" data-theme={vals.theme} id="top" style={{ position: "relative" }}>
        <a className="skip" href="#main">Skip to main content</a>
        <div className="scroll-bar" aria-hidden="true"></div>
        <header style={{ position: "absolute", top: "0", left: "0", right: "0", zIndex: "5", background: "transparent" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 24px", minHeight: "80px", paddingBlock: "14px" }}>
            <a href="#top" aria-label="CIGHT-BROWSER home" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
                <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
              </svg>
              {" "}
              <span style={{ fontWeight: "800", fontSize: "18px", letterSpacing: "-0.02em" }}>CIGHT-BROWSER</span>
            </a>
            <nav id="primary-nav" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setMenuOpen(false); }} style={{ display: "flex", alignItems: "center", gap: "24px" }}>
              <a className="nav-link" href="#features">Features</a>
              {" "}
              <a className="nav-link" href="#how">How it works</a>
              {" "}
              <a className="nav-link" href="#safety">Safety</a>
              {" "}
              <a className="nav-link" href="#technology">Technology</a>
              {" "}
              <a className="nav-link" href="#pricing">Pricing</a>
              {" "}
              <a className="nav-link" href="#faq">FAQ</a>
              {" "}
              <Link className="nav-link" href="/contact">Contact</Link>
              {vals.signedIn ? (
                <Link className="btn btn-primary menu-cta" href="/dashboard">Open the app</Link>
              ) : (
                <>
                  <Link className="btn btn-outline menu-cta" href="/sign-in">Sign in</Link>
                  <Link className="btn btn-primary menu-cta" href="/sign-up">Get started</Link>
                </>
              )}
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
              {vals.signedIn ? (
                <Link className="btn btn-primary hdr-cta" href="/dashboard">Open the app</Link>
              ) : (
                <>
                  <Link className="btn btn-outline hdr-cta" href="/sign-in">Sign in</Link>
                  <Link className="btn btn-primary hdr-cta" href="/sign-up">Get started</Link>
                </>
              )}
              <button className="icon-btn menu-btn" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  {menuOpen ? <path d="M6 6l12 12M18 6L6 18"></path> : <path d="M4 7h16M4 12h16M4 17h16"></path>}
                </svg>
              </button>
            </div>
          </div>
        </header>
        <main id="main">
          <section className="hero" aria-labelledby="hero-title" style={{ position: "relative", padding: "156px 0 72px", overflow: "hidden" }}>
            <div className="hero-bg" aria-hidden="true"></div>
            <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", textAlign: "left", gap: "26px" }}>
              <h1 id="hero-title" className="h-in" style={{ margin: "0", maxWidth: "940px", fontSize: "clamp(44px, 7vw, 86px)", lineHeight: "1.02", letterSpacing: "-0.045em", fontWeight: "800", textWrap: "balance" }}>Tell the web what you need. <span style={{ color: "var(--accent-text)" }}>Hear it get done.</span></h1>
              <p className="h-in d1 lead" style={{ maxWidth: "600px", fontSize: "clamp(18px, 2vw, 21px)" }}>Just say it. CIGHT-BROWSER clicks, types and reads the page for you — and checks with you before anything important.</p>
              <div className="h-in d2" style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "6px" }}>
                <Link className="btn btn-primary btn-lg" href="/sign-up">Get started<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                {" "}
                <Link className="btn btn-outline btn-lg" href="/sign-in">Sign in</Link>
              </div>
              <ul className="h-in d3" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px 22px", fontSize: "14.5px", color: "var(--muted)" }}>
                <li style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Built to WCAG 2.2</li>
                <li style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Works alongside your screen reader</li>
                <li style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>No special hardware — just a microphone</li>
              </ul>
              <figure className="h-in d4" style={{ margin: "36px 0 0", width: "100%" }}>
                <div className="zoom" style={{ border: "1px solid var(--border)", borderRadius: "18px", background: "var(--card)", boxShadow: "var(--shadow-lg)", overflow: "hidden", textAlign: "left" }}>
                  <figcaption className="sr-only">Animated preview of the CIGHT-BROWSER workspace: you ask for a black backpack under fifty dollars, browser actions appear one by one, the task timeline fills in, and Cight reads back the result.</figcaption>
                  <div aria-hidden="true">
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", height: "46px", padding: "0 16px", borderBottom: "1px solid var(--border)", background: "var(--bg2)" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "var(--border-strong)" }}></span>
                        <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "var(--border-strong)" }}></span>
                        <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "var(--border-strong)" }}></span>
                      </div>
                      <div className="mono" style={{ flex: "1", maxWidth: "440px", margin: "0 auto", height: "28px", borderRadius: "7px", background: "var(--card)", border: "1px solid var(--border)", fontSize: "12px", color: "var(--muted)", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--ok)" }}></span>app.cight-browser · live</div>
                    </div>
                    <div style={{ display: "flex", minHeight: "560px" }}>
                      <div className="pv-side" style={{ width: "210px", flexShrink: "0", borderRight: "1px solid var(--border)", padding: "20px 14px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "13.5px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0 8px 16px", fontWeight: "800" }}><span style={{ width: "20px", height: "20px", borderRadius: "5px", background: "var(--accent)" }}></span>CIGHT</div>
                        <div style={{ padding: "9px 10px", borderRadius: "8px", background: "var(--tint)", color: "var(--accent-text)", fontWeight: "700" }}>Assistant</div>
                        <div style={{ padding: "9px 10px", color: "var(--muted)" }}>Sessions</div>
                        <div style={{ padding: "9px 10px", color: "var(--muted)" }}>Task history</div>
                        <div style={{ padding: "9px 10px", color: "var(--muted)" }}>Describe page</div>
                        <div style={{ padding: "9px 10px", color: "var(--muted)" }}>Settings</div>
                        <div style={{ marginTop: "auto", padding: "12px", border: "1px solid var(--border)", borderRadius: "10px", fontSize: "12.5px", color: "var(--muted)" }}><span style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text)", fontWeight: "700" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--ok)" }}></span>Connected</span>Live updates on</div>
                      </div>
                      <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column" }}>
                        <div style={{ flex: "1", padding: "28px 32px", display: "flex", flexDirection: "column", gap: "18px" }}>
                          <div className="a1" style={{ alignSelf: "flex-end", maxWidth: "80%", padding: "14px 16px", borderRadius: "14px 14px 4px 14px", background: "var(--bg2)", border: "1px solid var(--border)", fontSize: "15px" }}>Find a black backpack under fifty dollars and add the cheapest one to my cart.</div>
                          <div style={{ maxWidth: "86%", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <div className="a1" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px", color: "var(--muted)" }}><span style={{ width: "18px", height: "18px", borderRadius: "5px", background: "var(--accent)" }}></span>Cight · working</div>
                            <div className="mono" style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12.5px" }}>
                              <span className="a2" style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--ok)" }}>✓</span><span style={{ color: "var(--muted)", width: "64px" }}>navigate</span>shop.example.com</span>
                              {" "}
                              <span className="a3" style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--ok)" }}>✓</span><span style={{ color: "var(--muted)", width: "64px" }}>type</span>search ← “black backpack”</span>
                              {" "}
                              <span className="a4" style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--ok)" }}>✓</span><span style={{ color: "var(--muted)", width: "64px" }}>select</span>Price ▸ Under $50</span>
                            </div>
                            <div className="a5" style={{ fontSize: "15px", lineHeight: "1.6", padding: "14px 16px", borderRadius: "12px", background: "var(--tint)", border: "1px solid var(--tint-line)" }}>Done. The Trailhead Daypack, thirty-four dollars, is in your cart. Want me to read the reviews?</div>
                          </div>
                        </div>
                        <div style={{ borderTop: "1px solid var(--border)", padding: "18px 24px", display: "flex", alignItems: "center", gap: "18px" }}>
                          <span className="mic-pulse" style={{ width: "54px", height: "54px", borderRadius: "50%", background: "var(--accent)", color: "var(--accent-ink)", display: "grid", placeItems: "center", flexShrink: "0" }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                              <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                            </svg>
                          </span>
                          <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                            <span style={{ fontSize: "12.5px", fontWeight: "700", color: "var(--accent-text)" }}>Listening</span>
                            {" "}
                            <span style={{ fontSize: "15.5px", overflow: "hidden" }}>
                              <span className="typing">find a black backpack under fifty dollars…</span>
                              <span className="caret"></span>
                            </span>
                          </div>
                          <div className="wave" style={{ height: "34px" }}>
                            <i style={{ height: "14px" }}></i>
                            <i style={{ height: "26px" }}></i>
                            <i style={{ height: "34px" }}></i>
                            <i style={{ height: "20px" }}></i>
                            <i style={{ height: "30px" }}></i>
                            <i style={{ height: "16px" }}></i>
                            <i style={{ height: "32px" }}></i>
                            <i style={{ height: "22px" }}></i>
                            <i style={{ height: "12px" }}></i>
                            <i style={{ height: "26px" }}></i>
                          </div>
                        </div>
                      </div>
                      <div className="pv-rail" style={{ width: "290px", flexShrink: "0", borderLeft: "1px solid var(--border)", padding: "24px 20px", display: "flex", flexDirection: "column", gap: "16px", fontSize: "13.5px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                          <span style={{ fontWeight: "700" }}>Task progress</span>
                          <span style={{ color: "var(--muted)", fontSize: "12.5px" }}>5 steps</span>
                        </div>
                        <div className="bar">
                          <span></span>
                        </div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className="node"> <b className="a2"></b> </span>Open the store</div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className="node"> <b className="a3"></b> </span>Search “black backpack”</div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className="node"> <b className="a4"></b> </span>Filter under $50</div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className="node"> <b className="a5"></b> </span>Open the cheapest</div>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}><span className="node"> <b className="a5"></b> </span>Add to cart</div>
                        <div style={{ marginTop: "auto", padding: "12px", borderRadius: "10px", background: "var(--ok-bg)", color: "var(--ok)", fontSize: "12.5px", fontWeight: "600" }}>Every action checked by the safety policy</div>
                      </div>
                    </div>
                  </div>
                </div>
              </figure>
            </div>
          </section>
          <section aria-labelledby="works-title" style={{ padding: "8px 0 56px" }}>
            <div className="wrap reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 40px", paddingBlock: "28px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
              <h2 id="works-title" style={{ margin: "0", fontSize: "14px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--muted)" }}>Works with the tools you already use</h2>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "16px 40px" }}>
                <li className="works"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M11 5L6 9H3v6h3l5 4V5z"></path> <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path> </svg>NVDA</li>
                <li className="works"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M11 5L6 9H3v6h3l5 4V5z"></path> <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path> </svg>VoiceOver</li>
                <li className="works"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"> <circle cx="12" cy="12" r="9"></circle> <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"></path> </svg>Chrome</li>
                <li className="works"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"> <circle cx="12" cy="12" r="9"></circle> <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"></path> </svg>Edge</li>
                <li className="works"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <rect x="2" y="6" width="20" height="12" rx="2"></rect> <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path> </svg>Your keyboard</li>
              </ul>
            </div>
          </section>
          <section aria-labelledby="say-title" style={{ padding: "24px 0 88px" }}>
            <div className="wrap">
              <h2 id="say-title" style={{ margin: "0", fontSize: "14px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--muted)" }}>Things you can say</h2>
            </div>
            <div className="marquee" style={{ marginTop: "22px" }}>
              <ul className="track" style={{ margin: "0", padding: "0", listStyle: "none" }}>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Open Wikipedia and read me today’s featured article”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“What’s on this page?”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Find a black backpack under fifty dollars”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Describe the chart”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Go back to the search results”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Stop”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Read me the reviews”</li>
                <li className="say"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Repeat that”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Open Wikipedia and read me today’s featured article”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“What’s on this page?”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Find a black backpack under fifty dollars”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Describe the chart”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Go back to the search results”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Stop”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Read me the reviews”</li>
                <li className="say" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>“Repeat that”</li>
              </ul>
            </div>
          </section>
          <section id="problem" className="sec" aria-labelledby="problem-title" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
              <div className="sec-head reveal">
                <p className="eyebrow">Why CIGHT-BROWSER</p>
                <h2 id="problem-title" className="h2">Screen readers read the page. CIGHT-BROWSER does the task.</h2>
                <p className="lead">The web is built for people who can see a layout and use a mouse. Screen readers help, but they read a page piece by piece — so even searching or filling in a form becomes slow and tiring. CIGHT-BROWSER lets you skip straight to the result.</p>
              </div>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "20px" }}>
                <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ic" style={{ color: "var(--muted)" }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 6h16M4 10h16M4 14h16M4 18h10"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>With a screen reader alone</h3>
                  </div>
                  <ul className="cmp" style={{ margin: "0", padding: "0", listStyle: "none", color: "var(--muted)" }}>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <circle cx="12" cy="12" r="8"></circle> <path d="M9 12h6"></path> </svg>Listen through the page, link by link and field by field</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <circle cx="12" cy="12" r="8"></circle> <path d="M9 12h6"></path> </svg>Remember where everything is on a layout you can’t see</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <circle cx="12" cy="12" r="8"></circle> <path d="M9 12h6"></path> </svg>Images, charts and banners often have no useful description</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <circle cx="12" cy="12" r="8"></circle> <path d="M9 12h6"></path> </svg>A wrong click can be hard to notice and harder to undo</li>
                  </ul>
                </div>
                <div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "18px", background: "var(--tint)", borderColor: "var(--tint-line)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>With CIGHT-BROWSER</h3>
                  </div>
                  <ul className="cmp" style={{ margin: "0", padding: "0", listStyle: "none" }}>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Say the goal once, in your own words</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Cight carries out the steps and tells you what it’s doing</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Ask what’s on the page — including images and charts</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Nothing sensitive happens without your clear yes</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
          <section id="modes" className="sec" aria-labelledby="modes-title" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
              <div className="reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
                <div className="sec-head">
                  <p className="eyebrow">Two modes, one conversation</p>
                  <h2 id="modes-title" className="h2">Act on the page. Or hear what’s on it.</h2>
                </div>
                <div className="tabs" role="tablist" aria-label="Modes">
                  <button type="button" role="tab" id="tab-task" aria-controls="panel-mode" aria-selected={vals.taskSel} onClick={vals.pickTask}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 3l14 7-6 2-2 6L5 3z"></path> </svg>Do it for me</button>
                  {" "}
                  <button type="button" role="tab" id="tab-perc" aria-controls="panel-mode" aria-selected={vals.percSel} onClick={vals.pickPerc}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path> <circle cx="12" cy="12" r="3"></circle> </svg>Tell me what’s here</button>
                </div>
              </div>
              <div id="panel-mode" role="tabpanel" aria-labelledby={vals.modeTabId}>
                {vals.isTask && (
                  <>
                    <div className="panel-in" style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
                      <div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                        <h3 style={{ margin: "0", fontSize: "26px", lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "700" }}>Say a goal. Cight works through it one safe step at a time.</h3>
                        <p className="lead" style={{ fontSize: "17px" }}>Cight looks at your goal, what it has already done and the page in front of it, then takes the next step. Every step is checked before it runs, and Cight keeps going until the job is done or you say stop.</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          <span style={{ fontSize: "14px", fontWeight: "700", color: "var(--muted)" }}>What Cight can do on a page</span>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <span className="chip mono">navigate</span>
                            <span className="chip mono">click</span>
                            <span className="chip mono">type</span>
                            <span className="chip mono">select</span>
                            <span className="chip mono">scroll</span>
                            <span className="chip mono">wait</span>
                            <span className="chip mono">describe</span>
                            <span className="chip mono">back</span>
                            <span className="chip mono">stop</span>
                          </div>
                        </div>
                      </div>
                      <div className="card" style={{ flex: "1 1 420px", minWidth: "0", padding: "24px", display: "flex", flexDirection: "column", gap: "4px" }}>
                        <div style={{ paddingBottom: "12px", borderBottom: "1px solid var(--border)" }}>
                          <span style={{ fontWeight: "700" }}>“Read me the summary of the Indus Valley Civilisation”</span>
                        </div>
                        <ol style={{ margin: "0", padding: "8px 0 0", listStyle: "none", display: "flex", flexDirection: "column" }}>
                          <li style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", gap: "12px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                            <span className="tag">navigate</span>
                            <span>Open Wikipedia</span>
                            <span style={{ fontSize: "13px", color: "var(--ok)", fontWeight: "600" }}>Allowed</span>
                          </li>
                          <li style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", gap: "12px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                            <span className="tag">type</span>
                            <span>Search “Indus Valley Civilisation”</span>
                            <span style={{ fontSize: "13px", color: "var(--ok)", fontWeight: "600" }}>Allowed</span>
                          </li>
                          <li style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", gap: "12px", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                            <span className="tag">click</span>
                            <span>Open the article</span>
                            <span style={{ fontSize: "13px", color: "var(--ok)", fontWeight: "600" }}>Allowed</span>
                          </li>
                          <li style={{ display: "grid", gridTemplateColumns: "64px 1fr auto", gap: "12px", alignItems: "center", padding: "12px 0" }}>
                            <span className="tag">describe</span>
                            <span>Read the summary aloud</span>
                            <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "600" }}>Speaking…</span>
                          </li>
                        </ol>
                      </div>
                    </div>
                  </>
                )}
                {vals.isPerc && (
                  <>
                    <div className="panel-in" style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center" }}>
                      <div style={{ flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                        <h3 style={{ margin: "0", fontSize: "26px", lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "700" }}>Ask what’s on screen. Get a description you can trust.</h3>
                        <p className="lead" style={{ fontSize: "17px" }}>Cight looks at the page the way you would if you could see it, then tells you what matters — images, charts, banners and key buttons. If it can’t read something clearly, it says so instead of guessing.</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                          <span className="chip">Images</span>
                          <span className="chip">Charts</span>
                          <span className="chip">Banners</span>
                          <span className="chip">Buttons &amp; forms</span>
                          <span className="chip">Pop-ups</span>
                        </div>
                      </div>
                      <div className="card" style={{ flex: "1 1 420px", minWidth: "0", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "14px", color: "var(--accent-text)", fontWeight: "700" }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M11 5L6 9H3v6h3l5 4V5z"></path> <path d="M15.5 8.5a5 5 0 0 1 0 7"></path> </svg>Spoken description</div>
                        <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>“An exhibition page called <strong>Monsoon in the City</strong>. A wide photo of a flooded street at dusk fills the top. Below are two photographs, a bar chart of monthly rainfall where July is highest, and a Buy tickets button.”</p>
                        <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "var(--warn-bg)", fontSize: "14.5px" }}>
                          <span style={{ fontWeight: "800", color: "var(--warn)" }}>?</span>
                          <span>One image near the footer has text too small to read reliably, so I won’t guess what it says.</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
          <section id="features" className="sec" aria-labelledby="features-title">
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "52px" }}>
              <div className="sec-head reveal">
                <p className="eyebrow">Features</p>
                <h2 id="features-title" className="h2">Everything a spoken browser needs — and nothing that gets in the way.</h2>
              </div>
              <div className="bento stagger">
                <article className="card s4" style={{ padding: "30px", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center" }}>
                  <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <span className="ic">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                        <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                      </svg>
                    </span>
                    <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Natural voice commands</h3>
                    <p style={{ margin: "0", color: "var(--muted)" }}>Speak in plain language. A live transcript shows what was heard before it’s sent, and you can always type instead. If the microphone isn’t available, you’re told why and how to fix it.</p>
                  </div>
                  <div aria-hidden="true" style={{ flex: "1 1 220px", display: "flex", alignItems: "center", gap: "16px", padding: "20px", borderRadius: "14px", background: "var(--bg2)", border: "1px solid var(--border)" }}>
                    <span className="mic-pulse" style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--accent)", color: "var(--accent-ink)", display: "grid", placeItems: "center", flexShrink: "0" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                        <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                      </svg>
                    </span>
                    <div className="wave" style={{ height: "40px", flex: "1", justifyContent: "center" }}>
                      <i style={{ height: "12px" }}></i>
                      <i style={{ height: "24px" }}></i>
                      <i style={{ height: "38px" }}></i>
                      <i style={{ height: "20px" }}></i>
                      <i style={{ height: "32px" }}></i>
                      <i style={{ height: "16px" }}></i>
                      <i style={{ height: "36px" }}></i>
                      <i style={{ height: "22px" }}></i>
                      <i style={{ height: "28px" }}></i>
                      <i style={{ height: "14px" }}></i>
                      <i style={{ height: "30px" }}></i>
                      <i style={{ height: "18px" }}></i>
                    </div>
                  </div>
                </article>
                <article className="card s2" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 12h4l3-8 4 16 3-8h4"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Live, spoken progress</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Hear each step as it happens — spoken aloud and announced to your screen reader.</p>
                </article>
                <article className="card s2" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 6h16M4 12h10M4 18h6"></path>
                      <path d="M16 16l2 2 4-4"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Multi-step tasks</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Search, filter, open, fill in — Cight chains the steps and keeps you posted.</p>
                </article>
                <article className="card s2" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                      <circle cx="9" cy="10" r="2"></circle>
                      <path d="M21 16l-5-5-9 9"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Page descriptions</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Images, charts and banners described aloud, with honest notes when something is unclear.</p>
                </article>
                <article className="card s2" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="6" y="6" width="12" height="12" rx="2"></rect>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Stop anytime</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Say “stop” or press Stop. If a page stops changing, Cight halts and tells you why.</p>
                </article>
                <article className="card s3" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                      <path d="M3 9h18M7 6.5h.01M10 6.5h.01"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Sessions that remember</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Each session keeps its own browser profile, so your sign-ins and open pages are there when you come back.</p>
                </article>
                <article className="card s3" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "4px 0 0", fontSize: "21px", fontWeight: "700", letterSpacing: "-0.01em" }}>Hands-free sign-ins</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Saved passwords are filled in for you — never read aloud. For CAPTCHAs and security codes, Cight pauses and hands that step to you.</p>
                </article>
              </div>
            </div>
          </section>
          <section id="how" className="sec" aria-labelledby="how-title" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
              <div className="sec-head reveal">
                <p className="eyebrow">How it works</p>
                <h2 id="how-title" className="h2">From a sentence to a finished task.</h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div className="how-row" aria-hidden="true" style={{ padding: "0 24px", marginBottom: "-25px" }}>
                  <div className="how-line">
                    <span></span>
                  </div>
                </div>
                <ol className="stagger" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px" }}>
                  <li className="how-step" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <span className="step-num">01</span>
                    <h3 style={{ margin: "6px 0 0", fontSize: "20px", fontWeight: "700" }}>Say your goal</h3>
                    <p style={{ margin: "0", color: "var(--muted)" }}>Speak naturally. Check the transcript, then send — or just type.</p>
                  </li>
                  <li className="how-step" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <span className="step-num">02</span>
                    <h3 style={{ margin: "6px 0 0", fontSize: "20px", fontWeight: "700" }}>Cight plans a step</h3>
                    <p style={{ margin: "0", color: "var(--muted)" }}>It reads the page and decides on the single best next action.</p>
                  </li>
                  <li className="how-step" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <span className="step-num">03</span>
                    <h3 style={{ margin: "6px 0 0", fontSize: "20px", fontWeight: "700" }}>It’s checked, then done</h3>
                    <p style={{ margin: "0", color: "var(--muted)" }}>The safety policy approves the action before the browser carries it out.</p>
                  </li>
                  <li className="how-step" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <span className="step-num">04</span>
                    <h3 style={{ margin: "6px 0 0", fontSize: "20px", fontWeight: "700" }}>You hear the result</h3>
                    <p style={{ margin: "0", color: "var(--muted)" }}>Progress is spoken as it happens, ending with a short summary.</p>
                  </li>
                </ol>
              </div>
            </div>
          </section>
          <section id="safety" className="sec" aria-labelledby="safety-title">
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "52px" }}>
              <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
                <div className="sec-head">
                  <p className="eyebrow">Safety by design</p>
                  <h2 id="safety-title" className="h2">The AI suggests. A fixed safety policy decides.</h2>
                </div>
                <p className="lead" style={{ maxWidth: "420px", fontSize: "17px" }}>The same action on the same page always gets the same decision. When in doubt, the stricter choice wins.</p>
              </div>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
                <div className="decision">
                  <span className="bar-top" style={{ background: "var(--ok)" }}></span>
                  <span style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", minHeight: "30px", padding: "0 12px", borderRadius: "8px", background: "var(--ok-bg)", color: "var(--ok)", fontWeight: "700", fontSize: "14px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Go ahead</span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Everyday actions</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Opening pages, searching, scrolling and reading run straight away.</p>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", marginTop: "auto" }}>e.g. search “black backpack”</span>
                </div>
                <div className="decision">
                  <span className="bar-top" style={{ background: "var(--accent)" }}></span>
                  <span style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", minHeight: "30px", padding: "0 12px", borderRadius: "8px", background: "var(--tint)", color: "var(--accent-text)", fontWeight: "700", fontSize: "14px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M12 3l8 3v6c0 4.5-3.4 8.1-8 9-4.6-.9-8-4.5-8-9V6l8-3z"></path> </svg>Ask you first</span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Sensitive actions</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Deleting, changing your account, uploading files or sharing personal details waits for your yes.</p>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", marginTop: "auto" }}>e.g. submit your delivery address</span>
                </div>
                <div className="decision">
                  <span className="bar-top" style={{ background: "var(--info)" }}></span>
                  <span style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", minHeight: "30px", padding: "0 12px", borderRadius: "8px", background: "var(--info-bg)", color: "var(--info)", fontWeight: "700", fontSize: "14px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M8 13V5a2 2 0 0 1 4 0v6M12 11V4a2 2 0 0 1 4 0v8M16 8a2 2 0 0 1 4 0v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4 15a2 2 0 0 1 3-2.6l1 1.1"></path> </svg>Hand over to you</span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Human-only steps</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>CAPTCHAs and security codes pause the task until you’ve done them yourself.</p>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", marginTop: "auto" }}>e.g. a security check appears</span>
                </div>
                <div className="decision">
                  <span className="bar-top" style={{ background: "var(--err)" }}></span>
                  <span style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "8px", minHeight: "30px", padding: "0 12px", borderRadius: "8px", background: "var(--err-bg)", color: "var(--err)", fontWeight: "700", fontSize: "14px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"> <circle cx="12" cy="12" r="8"></circle> <path d="M6.5 6.5l11 11"></path> </svg>Block</span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Anything unsupported</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Actions outside the approved list, or that can’t be checked safely, never run.</p>
                  <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", marginTop: "auto" }}>e.g. an unknown action type</span>
                </div>
              </div>
              <div className="reveal card" style={{ padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "center" }}>
                <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <h3 style={{ margin: "0", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.02em" }}>Confirmations you can answer with your voice.</h3>
                  <p style={{ margin: "0", color: "var(--muted)" }}>Cight explains exactly what it’s about to do and why it’s asking. Say “confirm” or “cancel”, or use the buttons. If you don’t answer, nothing happens.</p>
                </div>
                <div aria-hidden="true" style={{ flex: "1 1 380px", padding: "22px", borderRadius: "16px", border: "1px solid var(--border)", background: "var(--elev)", boxShadow: "var(--shadow)", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span style={{ alignSelf: "flex-start", padding: "4px 10px", borderRadius: "7px", background: "var(--tint)", color: "var(--accent-text)", fontSize: "13px", fontWeight: "700" }}>Needs your approval</span>
                  {" "}
                  <span style={{ fontSize: "19px", fontWeight: "700", lineHeight: "1.3" }}>Delete 3 items from your wishlist?</span>
                  {" "}
                  <span style={{ fontSize: "14.5px", color: "var(--muted)" }}>Deleting is permanent. I always check with you before removing anything.</span>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <span style={{ flex: "1", minHeight: "46px", borderRadius: "10px", border: "2px solid var(--border-strong)", display: "grid", placeItems: "center", fontWeight: "700", fontSize: "15px" }}>Cancel, keep them</span>
                    <span style={{ flex: "1", minHeight: "46px", borderRadius: "10px", background: "var(--accent)", color: "var(--accent-ink)", display: "grid", placeItems: "center", fontWeight: "700", fontSize: "15px" }}>Confirm and delete</span>
                  </div>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontSize: "13px", color: "var(--muted)" }}><span className="wave" style={{ height: "16px" }}> <i style={{ height: "8px" }}></i> <i style={{ height: "14px" }}></i> <i style={{ height: "10px" }}></i> <i style={{ height: "16px" }}></i> </span>Listening for “confirm” or “cancel”</span>
                </div>
              </div>
            </div>
          </section>
          <section id="use-cases" className="sec" aria-labelledby="uc-title" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              <div className="sec-head reveal">
                <p className="eyebrow">Use cases</p>
                <h2 id="uc-title" className="h2">Made for the things you do online every day.</h2>
              </div>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px" }}>
                <article className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 7h14l-1.5 11h-11L5 7z"></path>
                      <path d="M9 7a3 3 0 0 1 6 0"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Shopping</h3>
                  <p style={{ margin: "0", padding: "12px 14px", borderRadius: "10px", background: "var(--bg2)", fontSize: "15px" }}>“Find a black backpack under $50 and add the cheapest to my cart.”</p>
                </article>
                <article className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2V5z"></path>
                      <path d="M8 7h6M8 11h6"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Reading &amp; research</h3>
                  <p style={{ margin: "0", padding: "12px 14px", borderRadius: "10px", background: "var(--bg2)", fontSize: "15px" }}>“Open the article on the Indus Valley Civilisation and read me the summary.”</p>
                </article>
                <article className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                      <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Images &amp; charts</h3>
                  <p style={{ margin: "0", padding: "12px 14px", borderRadius: "10px", background: "var(--bg2)", fontSize: "15px" }}>“What does the rainfall chart on this page show?”</p>
                </article>
                <article className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="4" y="3" width="16" height="18" rx="2"></rect>
                      <path d="M8 8h8M8 12h8M8 16h4"></path>
                    </svg>
                  </span>
                  <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "700" }}>Forms &amp; accounts</h3>
                  <p style={{ margin: "0", padding: "12px 14px", borderRadius: "10px", background: "var(--bg2)", fontSize: "15px" }}>“Update my delivery address.” Cight fills it in, then asks before saving.</p>
                </article>
              </div>
            </div>
          </section>
          <section id="accessibility" className="sec" aria-labelledby="a11y-title" style={{ background: "var(--tint)", borderTop: "1px solid var(--tint-line)", borderBottom: "1px solid var(--tint-line)" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
              <div className="reveal" style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
                <p className="eyebrow">Accessibility</p>
                <h2 id="a11y-title" className="h2">Designed for listening first — and comfortable to look at.</h2>
                <ul className="stagger" style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "14px 24px" }}>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Built to WCAG 2.2 with semantic structure</span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Every spoken update also written and announced</span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Full keyboard control, visible focus</span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Large controls and adjustable text size</span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Light and dark themes built for contrast</span>
                  </li>
                  <li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}>
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                    <span>Respects your reduced-motion setting</span>
                  </li>
                </ul>
              </div>
              <div className="reveal" style={{ flex: "1 1 420px", minWidth: "0", padding: "28px", borderRadius: "18px", background: "var(--card)", border: "1px solid var(--tint-line)", boxShadow: "var(--shadow)", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                  <span style={{ fontWeight: "700" }}>What you hear</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--accent-text)", fontWeight: "600" }}><span className="wave" style={{ height: "16px" }}> <i style={{ height: "8px" }}></i> <i style={{ height: "14px" }}></i> <i style={{ height: "10px" }}></i> <i style={{ height: "16px" }}></i> </span>Also shown as text</span>
                </div>
                <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
                  <li style={{ display: "flex", gap: "16px", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", width: "40px", flexShrink: "0", paddingTop: "2px" }}>0:00</span>
                    <span>Starting: read the summary of the Indus Valley Civilisation.</span>
                  </li>
                  <li style={{ display: "flex", gap: "16px", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", width: "40px", flexShrink: "0", paddingTop: "2px" }}>0:03</span>
                    <span>Opened Wikipedia. Searching for the article.</span>
                  </li>
                  <li style={{ display: "flex", gap: "16px", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", width: "40px", flexShrink: "0", paddingTop: "2px" }}>0:07</span>
                    <span>On the article. It opens with a map of the main cities. Reading the summary now.</span>
                  </li>
                  <li style={{ display: "flex", gap: "16px", padding: "12px 0" }}>
                    <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", width: "40px", flexShrink: "0", paddingTop: "2px" }}>0:31</span>
                    <span>Done. Say “more” to keep reading, or ask me about the map.</span>
                  </li>
                </ol>
              </div>
            </div>
          </section>
          <section id="technology" className="sec" aria-labelledby="tech-title">
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
                <div className="sec-head">
                  <p className="eyebrow">Under the hood</p>
                  <h2 id="tech-title" className="h2">Fast, reliable, and always ready to stop.</h2>
                </div>
                <p className="lead" style={{ maxWidth: "420px", fontSize: "17px" }}>Browser and AI work runs in the background, so the controls — including Stop — respond instantly while a task is running.</p>
              </div>
              <div className="pipe reveal" role="list" aria-label="How a request flows through CIGHT-BROWSER">
                <div className="pnode" role="listitem">
                  <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "700" }}>1 · You</span>
                  <strong style={{ fontSize: "17px" }}>Voice &amp; text</strong>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Web Speech API for recognition and speech</span>
                </div>
                <span className="conn" aria-hidden="true"></span>
                <div className="pnode" role="listitem">
                  <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "700" }}>2 · Interface</span>
                  <strong style={{ fontSize: "17px" }}>Next.js app</strong>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>React, TypeScript, Tailwind and Zustand</span>
                </div>
                <span className="conn" aria-hidden="true"></span>
                <div className="pnode" role="listitem">
                  <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "700" }}>3 · Real time</span>
                  <strong style={{ fontSize: "17px" }}>Django + Channels</strong>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>WebSocket events for commands, status and confirmations</span>
                </div>
                <span className="conn" aria-hidden="true"></span>
                <div className="pnode" role="listitem">
                  <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "700" }}>4 · Workers</span>
                  <strong style={{ fontSize: "17px" }}>Celery + Redis</strong>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>Queues tasks so nothing blocks the interface</span>
                </div>
                <span className="conn" aria-hidden="true"></span>
                <div className="pnode" role="listitem">
                  <span style={{ fontSize: "13px", color: "var(--accent-text)", fontWeight: "700" }}>5 · Browser</span>
                  <strong style={{ fontSize: "17px" }}>Managed Chromium</strong>
                  <span style={{ fontSize: "14px", color: "var(--muted)" }}>browser-use with Playwright carries out actions</span>
                </div>
              </div>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px" }}>
                <div className="card" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Gemini, in two roles</strong>
                    <span style={{ color: "var(--muted)", fontSize: "15px" }}>One agent plans actions; another describes pages. They’re kept separate on purpose.</span>
                  </div>
                </div>
                <div className="card" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l8 3v6c0 4.5-3.4 8.1-8 9-4.6-.9-8-4.5-8-9V6l8-3z"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>A safety policy the AI can’t override</strong>
                    <span style={{ color: "var(--muted)", fontSize: "15px" }}>Every action is validated and checked, no matter what the model suggests.</span>
                  </div>
                </div>
                <div className="card" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span className="ic">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <ellipse cx="12" cy="6" rx="7" ry="3"></ellipse>
                      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Never lose your place</strong>
                    <span style={{ color: "var(--muted)", fontSize: "15px" }}>Sessions and tasks are saved on the server, so a dropped connection picks up where it left off.</span>
                  </div>
                </div>
              </div>
              <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
                <span className="chip">Next.js</span>
                <span className="chip">React</span>
                <span className="chip">TypeScript</span>
                <span className="chip">Tailwind CSS</span>
                <span className="chip">Zustand</span>
                <span className="chip">Web Speech API</span>
                <span className="chip">Django</span>
                <span className="chip">Django Channels</span>
                <span className="chip">PostgreSQL</span>
                <span className="chip">Redis</span>
                <span className="chip">Celery</span>
                <span className="chip">Gemini API</span>
                <span className="chip">browser-use</span>
                <span className="chip">Playwright</span>
                <span className="chip">Chromium</span>
                <span className="chip">Docker Compose</span>
              </div>
            </div>
          </section>
          <section id="privacy" className="sec" aria-labelledby="privacy-title" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "48px 80px" }}>
              <div className="reveal" style={{ flex: "1 1 340px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="eyebrow">Privacy &amp; security</p>
                <h2 id="privacy-title" className="h2">Your browsing stays yours.</h2>
                <p className="lead" style={{ fontSize: "17px" }}>A browser that acts for you has to be trustworthy. Here’s how CIGHT-BROWSER handles what matters most.</p>
              </div>
              <ul className="stagger" style={{ flex: "2 1 560px", minWidth: "0", margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", columnGap: "40px" }}>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Passwords stay secret</strong>
                    <span style={{ color: "var(--muted)" }}>Stored securely, filled in for you, and never spoken aloud.</span>
                  </div>
                </li>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l8 3v6c0 4.5-3.4 8.1-8 9-4.6-.9-8-4.5-8-9V6l8-3z"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Security codes are never kept</strong>
                    <span style={{ color: "var(--muted)" }}>You enter one-time codes and CAPTCHAs yourself. Cight doesn’t store them.</span>
                  </div>
                </li>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="4"></circle>
                      <path d="M4 21a8 8 0 0 1 16 0"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Only you can see your sessions</strong>
                    <span style={{ color: "var(--muted)" }}>Your sessions, tasks and confirmations can’t be read or used by anyone else.</span>
                  </div>
                </li>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12h16M14 6l6 6-6 6"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Encrypted connections</strong>
                    <span style={{ color: "var(--muted)" }}>Everything between you and CIGHT-BROWSER travels over HTTPS and secure WebSockets.</span>
                  </div>
                </li>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18M6 12h12M10 18h4"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>Only what’s needed goes to the AI</strong>
                    <span style={{ color: "var(--muted)" }}>Requests carry just your task and the page in front of you — nothing more.</span>
                  </div>
                </li>
                <li className="priv">
                  <span className="lock" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "17px" }}>You’re in control of your data</strong>
                    <span style={{ color: "var(--muted)" }}>Close sessions, clear history or delete your account whenever you like.</span>
                  </div>
                </li>
              </ul>
            </div>
          </section>
          <section id="pricing" className="sec" aria-labelledby="pricing-title">
            <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
              <div className="reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
                <div className="sec-head">
                  <p className="eyebrow">Pricing</p>
                  <h2 id="pricing-title" className="h2">Simple plans. Every accessibility feature included.</h2>
                </div>
                <div className="billing" role="group" aria-label="Billing period">
                  <button type="button" aria-pressed={vals.monthlyOn} onClick={vals.pickMonthly}>Monthly</button>
                  {" "}
                  <button type="button" aria-pressed={vals.yearlyOn} onClick={vals.pickYearly}>Yearly</button>
                </div>
              </div>
              <div className="stagger" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "20px", alignItems: "stretch" }}>
                <article className="plan">
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>Starter</h3>
                    <span style={{ color: "var(--muted)" }}>Try CIGHT-BROWSER at your own pace.</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "44px", fontWeight: "800", letterSpacing: "-0.03em" }}>[FREE]</span>
                  </div>
                  <Link className="btn btn-outline btn-lg" href="/sign-up">Create free account</Link>
                  <ul className="plan-feat" style={{ margin: "0", padding: "16px 0 0", listStyle: "none", borderTop: "1px solid var(--border)" }}>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Voice and text commands</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Page descriptions</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>[NUMBER] tasks a month</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>One saved browser profile</li>
                  </ul>
                </article>
                <article className="plan" style={{ border: "2px solid var(--accent)", boxShadow: "var(--shadow-lg)", position: "relative" }}>
                  <span style={{ position: "absolute", top: "-14px", left: "32px", padding: "4px 12px", borderRadius: "999px", background: "var(--accent)", color: "var(--accent-ink)", fontSize: "13px", fontWeight: "700" }}>Most popular</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>Personal</h3>
                    <span style={{ color: "var(--muted)" }}>For everyday browsing, every day.</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "44px", fontWeight: "800", letterSpacing: "-0.03em" }}>{vals.personalPrice}</span>
                    <span style={{ color: "var(--muted)" }}>{vals.per}</span>
                  </div>
                  <Link className="btn btn-primary btn-lg" href="/sign-up">Get started<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                  <ul className="plan-feat" style={{ margin: "0", padding: "16px 0 0", listStyle: "none", borderTop: "1px solid var(--border)" }}>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Everything in Starter</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Unlimited multi-step tasks</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Saved sign-ins and multiple profiles</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Full task history</li>
                  </ul>
                </article>
                <article className="plan">
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "700" }}>Organisations</h3>
                    <span style={{ color: "var(--muted)" }}>For schools, charities and accessibility teams.</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "44px", fontWeight: "800", letterSpacing: "-0.03em" }}>Custom</span>
                  </div>
                  <Link className="btn btn-outline btn-lg" href="/contact">Talk to us</Link>
                  <ul className="plan-feat" style={{ margin: "0", padding: "16px 0 0", listStyle: "none", borderTop: "1px solid var(--border)" }}>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Everything in Personal</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Accounts for your whole group</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Help with setup and training</li>
                    <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>Priority support</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
          <section id="faq" className="sec" aria-labelledby="faq-title" style={{ borderTop: "1px solid var(--border)" }}>
            <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "48px 80px" }}>
              <div className="reveal" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <p className="eyebrow">FAQ</p>
                <h2 id="faq-title" className="h2">Questions, answered.</h2>
                <p className="lead" style={{ fontSize: "17px" }}>Can’t find what you need? <Link className="link" href="/contact">Get in touch</Link> and we’ll get back to you.</p>
              </div>
              <div className="reveal" style={{ flex: "2 1 520px", minWidth: "0" }}>
                {(vals.faqs || []).map((f: any, _i0: number) => (
                  <Fragment key={_i0}>
                    <div className={`faq-item ${f.cls}`}>
                      <h3 style={{ margin: "0" }}>
                        <button className="faq-q" type="button" aria-expanded={f.expanded} aria-controls={f.pid} id={f.bid} onClick={f.toggle}>
                          <span>{f.q}</span>
                          <span className="plus" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                              <path d="M12 5v14M5 12h14"></path>
                            </svg>
                          </span>
                        </button>
                      </h3>
                      <div className="faq-a" id={f.pid} role="region" aria-labelledby={f.bid}>
                        <div>
                          <p style={{ margin: "0", padding: "0 4px 22px", color: "var(--muted)", fontSize: "16.5px", maxWidth: "660px" }}>{f.a}</p>
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section aria-labelledby="cta-title" style={{ padding: "0 0 112px" }}>
            <div className="wrap">
              <div className="reveal" style={{ position: "relative", overflow: "hidden", padding: "clamp(36px, 6vw, 72px)", borderRadius: "24px", background: "var(--band)", color: "var(--band-text)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px" }}>
                <div aria-hidden="true" style={{ position: "absolute", right: "-40px", top: "50%", transform: "translateY(-50%)", opacity: ".5" }}>
                  <span className="wave" style={{ height: "220px", gap: "10px" }}>
                    <i style={{ height: "60px", width: "8px" }}></i>
                    <i style={{ height: "140px", width: "8px" }}></i>
                    <i style={{ height: "200px", width: "8px" }}></i>
                    <i style={{ height: "110px", width: "8px" }}></i>
                    <i style={{ height: "170px", width: "8px" }}></i>
                    <i style={{ height: "80px", width: "8px" }}></i>
                    <i style={{ height: "190px", width: "8px" }}></i>
                    <i style={{ height: "120px", width: "8px" }}></i>
                  </span>
                </div>
                <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "14px", maxWidth: "600px" }}>
                  <h2 id="cta-title" style={{ margin: "0", fontSize: "clamp(30px, 4vw, 46px)", lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "800" }}>Ready when you are. Just say the word.</h2>
                  <p style={{ margin: "0", color: "var(--band-muted)", fontSize: "18px" }}>Create an account, allow the microphone, and say your first command.</p>
                </div>
                <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Link className="btn btn-primary btn-lg" href="/sign-up">Get started<svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></Link>
                  {" "}
                  <Link className="btn btn-lg" href="/sign-in" style={{ background: "transparent", color: "var(--band-text)", border: "1.5px solid var(--band-muted)" }}>Sign in</Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer style={{ borderTop: "1px solid var(--border)", padding: "64px 0 40px" }}>
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "320px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                  <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
                  <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
                </svg>
                <span style={{ fontWeight: "800", fontSize: "17px" }}>CIGHT-BROWSER</span>
              </div>
              <p style={{ margin: "0", fontSize: "15px", color: "var(--muted)" }}>The conversational voice browser for blind and low-vision people.</p>
              <Link className="btn btn-primary" href="/sign-up" style={{ alignSelf: "flex-start" }}>Get started</Link>
            </div>
            <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "56px", fontSize: "15px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontWeight: "700" }}>Product</span>
                <a className="nav-link" href="#features" style={{ padding: "2px 0" }}>Features</a>
                <a className="nav-link" href="#how" style={{ padding: "2px 0" }}>How it works</a>
                <a className="nav-link" href="#safety" style={{ padding: "2px 0" }}>Safety</a>
                <a className="nav-link" href="#pricing" style={{ padding: "2px 0" }}>Pricing</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontWeight: "700" }}>Resources</span>
                <a className="nav-link" href="#accessibility" style={{ padding: "2px 0" }}>Accessibility</a>
                <a className="nav-link" href="#technology" style={{ padding: "2px 0" }}>Technology</a>
                <a className="nav-link" href="#privacy" style={{ padding: "2px 0" }}>Privacy &amp; security</a>
                <a className="nav-link" href="#faq" style={{ padding: "2px 0" }}>FAQ</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span style={{ fontWeight: "700" }}>Company</span>
                <Link className="nav-link" href="/contact" style={{ padding: "2px 0" }}>Contact us</Link>
                <Link className="nav-link" href="/sign-in" style={{ padding: "2px 0" }}>Sign in</Link>
                <Link className="nav-link" href="/sign-up" style={{ padding: "2px 0" }}>Create account</Link>
              </div>
            </nav>
          </div>
          <div className="wrap" style={{ marginTop: "48px", paddingTop: "24px", borderTop: "1px solid var(--border)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", fontSize: "14px", color: "var(--muted)" }}>
            <span>© 2026 CIGHT-BROWSER. All rights reserved.</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
              <a className="nav-link" href="#" style={{ padding: "0" }}>[Privacy policy]</a>
              <a className="nav-link" href="#" style={{ padding: "0" }}>[Terms of use]</a>
              <a className="nav-link" href="#top" style={{ padding: "0" }}>Back to top ↑</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
