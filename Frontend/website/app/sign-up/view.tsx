'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function SignUpView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  return (
    <>
      <div className="cb-signup" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <main style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", padding: "28px clamp(16px, 5vw, 64px) 40px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <Link href="/" aria-label="CIGHT-BROWSER home" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
                <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
              </svg>
              <span style={{ fontWeight: "700", fontSize: "17px" }}>CIGHT-BROWSER</span>
            </Link>
            {" "}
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
          </div>
          <div className="form-in" style={{ flex: "1", width: "100%", maxWidth: "460px", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "40px 0" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h1 style={{ margin: "0", fontSize: "36px", lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "600" }}>Create your account</h1>
              <p style={{ margin: "0", color: "var(--muted)", fontSize: "17px" }}>It takes a minute. You can change every preference later in Settings.</p>
            </div>
            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }} aria-label="Create account" onSubmit={vals.submit} noValidate>
              {vals.hasErrors && (
                <div role="alert" style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "14px 16px", borderRadius: "12px", background: "var(--err-bg)", border: "1px solid var(--err)" }}>
                  <strong>Please fix the following:</strong>
                  <ul style={{ margin: "0", paddingLeft: "20px" }}>
                    {vals.errors.map((e: string) => <li key={e}>{e}</li>)}
                  </ul>
                </div>
              )}
              <div className="field-wrap">
                <label htmlFor="su-name">Full name</label>
                <input id="su-name" name="name" className="field" type="text" autoComplete="name" />
              </div>
              <div className="field-wrap">
                <label htmlFor="su-email">Email</label>
                <input id="su-email" name="email" className="field" type="email" autoComplete="email" placeholder="you@example.com" />
              </div>
              <div className="field-wrap">
                <label htmlFor="su-pass">Password</label>
                <div style={{ position: "relative" }}>
                  <input id="su-pass" name="password" className="field" type={vals.passType} onChange={vals.onPw} autoComplete="new-password" aria-describedby="pass-rules" style={{ paddingRight: "80px" }} />
                  <button className="reveal-btn" type="button" onClick={vals.togglePass} aria-pressed={vals.passShown} aria-label="Show password">{vals.passBtn}</button>
                </div>
                <ul id="pass-rules" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexWrap: "wrap", gap: "6px 18px", color: "var(--muted)" }}>
                  <li className="rule" style={{ color: vals.ruleLen }}>{vals.okLen ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"></path></svg> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"> <circle cx="12" cy="12" r="8"></circle> </svg>}At least 8 characters</li>
                  <li className="rule" style={{ color: vals.ruleNum }}>{vals.okNum ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"></path></svg> : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"> <circle cx="12" cy="12" r="8"></circle> </svg>}One number</li>
                </ul>
              </div>
              <fieldset style={{ margin: "0", padding: "0", border: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <legend style={{ fontWeight: "500", marginBottom: "8px" }}>Start with</legend>
                <label className="check">
                  <input type="checkbox" name="speak" defaultChecked />
                  <span>Speak responses aloud<span className="hint" style={{ display: "block" }}>Everything spoken is also shown on screen.</span></span>
                </label>
                {" "}
                <label className="check">
                  <input type="checkbox" name="describe" />
                  <span>Describe each new page automatically</span>
                </label>
              </fieldset>
              <label className="check">
                <input type="checkbox" name="agree" />
                <span>I agree to the <a className="link" href="#">[Terms of use]</a> and <a className="link" href="#">[Privacy notice]</a></span>
              </label>
              {" "}
              <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>Create account</button>
            </form>
            <p style={{ margin: "0", color: "var(--muted)" }}>Already have an account? <Link className="link" href="/sign-in">Sign in</Link></p>
          </div>
        </main>
        <aside aria-label="What happens next" style={{ flex: "1 1 420px", minWidth: "0", background: "var(--tint)", borderLeft: "1px solid var(--tint-line)", display: "flex", alignItems: "center", justifyContent: "center", padding: "56px clamp(16px, 5vw, 72px)" }}>
          <div style={{ maxWidth: "420px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ margin: "0", fontSize: "14px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--accent-text)" }}>What happens next</p>
            <ol className="next">
              <li>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "4px" }}>
                  <strong style={{ fontSize: "18px" }}>Allow your microphone</strong>
                  <span style={{ color: "var(--muted)" }}>Your browser asks once. If you’d rather type, that works too.</span>
                </div>
              </li>
              <li>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "4px" }}>
                  <strong style={{ fontSize: "18px" }}>Say your first command</strong>
                  <span style={{ color: "var(--muted)" }}>Try “open Wikipedia” or “what can you do?”</span>
                </div>
              </li>
              <li>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "4px" }}>
                  <strong style={{ fontSize: "18px" }}>Stay in charge</strong>
                  <span style={{ color: "var(--muted)" }}>Cight asks before anything sensitive, and stops the moment you say “stop”.</span>
                </div>
              </li>
            </ol>
          </div>
        </aside>
      </div>
    </>
  );
}
