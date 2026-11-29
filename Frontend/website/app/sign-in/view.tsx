'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function SignInView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  return (
    <>
      <div className="cb-signin" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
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
          <div className="form-in" style={{ flex: "1", width: "100%", maxWidth: "440px", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", gap: "28px", padding: "48px 0" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h1 style={{ margin: "0", fontSize: "36px", lineHeight: "1.1", letterSpacing: "-0.03em", fontWeight: "600" }}>Welcome back</h1>
              <p style={{ margin: "0", color: "var(--muted)", fontSize: "17px" }}>Sign in to pick up your sessions where you left them.</p>
            </div>
            {vals.showError && (
              <>
                <div role="alert" style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "14px 16px", borderRadius: "12px", background: "var(--err-bg)", border: "1px solid var(--err)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--err)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                    <path d="M12 3l9.5 17h-19L12 3z"></path>
                    <path d="M12 10v4M12 17.5h.01"></path>
                  </svg>
                  {" "}
                  <span>{vals.errorText} Check them and try again, or <Link className="link" href="/recovery">reset your password</Link>.</span>
                </div>
              </>
            )}
            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }} aria-label="Sign in" onSubmit={vals.submit} noValidate>
              <div className="field-wrap">
                <label htmlFor="si-email">Email</label>
                <input id="si-email" name="email" className="field" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={vals.invalid} />
              </div>
              <div className="field-wrap">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                  <label htmlFor="si-pass">Password</label>
                  <Link className="link" href="/recovery" style={{ fontSize: "15px" }}>Forgot password?</Link>
                </div>
                <div style={{ position: "relative" }}>
                  <input id="si-pass" name="password" className="field" type={vals.passType} autoComplete="current-password" aria-invalid={vals.invalid} style={{ paddingRight: "80px" }} />
                  <button className="reveal-btn" type="button" onClick={vals.togglePass} aria-pressed={vals.passShown} aria-label="Show password">{vals.passBtn}</button>
                </div>
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px", cursor: "pointer" }}><input type="checkbox" defaultChecked style={{ width: "22px", height: "22px", accentColor: "var(--accent)" }} />Keep me signed in on this device</label>
              {" "}
              <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>Sign in</button>
              <div className="demo-divider" aria-hidden="true"><span>or</span></div>
              <button className="btn btn-ghost" type="button" onClick={vals.demo} style={{ width: "100%" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
                Continue with demo account
              </button>
              <p style={{ margin: "0", fontSize: "14px", color: "var(--muted)", textAlign: "center" }}>Demo sign-in: demo@cight.app · demo1234</p>
            </form>
            <p style={{ margin: "0", color: "var(--muted)" }}>New to CIGHT-BROWSER? <Link className="link" href="/sign-up">Create an account</Link></p>
          </div>
        </main>
        <aside aria-label="What you can do after signing in" style={{ flex: "1 1 420px", minWidth: "0", background: "var(--tint)", borderLeft: "1px solid var(--tint-line)", display: "flex", alignItems: "center", justifyContent: "center", padding: "56px clamp(16px, 5vw, 72px)" }}>
          <div style={{ maxWidth: "420px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <p style={{ margin: "0", fontSize: "14px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--accent-text)" }}>Once you're in, just say</p>
            <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
              <li className="say">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}>
                  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                </svg>
                <span style={{ fontSize: "20px", lineHeight: "1.4" }}>“Open Wikipedia and read me today’s featured article.”</span>
              </li>
              <li className="say">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}>
                  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                </svg>
                <span style={{ fontSize: "20px", lineHeight: "1.4" }}>“Find a black backpack under fifty dollars.”</span>
              </li>
              <li className="say">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}>
                  <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                </svg>
                <span style={{ fontSize: "20px", lineHeight: "1.4" }}>“What’s on this page?”</span>
              </li>
            </ul>
            <p style={{ margin: "0", color: "var(--muted)" }}>This form works with your screen reader’s form mode. After signing in, everything else can be done by voice.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
