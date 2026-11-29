'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function RecoveryView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  return (
    <>
      <div className="cb-recovery" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", padding: "28px clamp(16px, 5vw, 64px) 40px" }}>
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
        <main style={{ flex: "1", display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 0" }}>
          <div style={{ width: "100%", maxWidth: "480px", padding: "clamp(24px, 5vw, 40px)", border: "1px solid var(--border)", borderRadius: "18px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "24px" }}>
            {vals.isForm && (
              <>
                <div className="pop" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <span aria-hidden="true" style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--tint)", border: "1px solid var(--tint-line)", display: "grid", placeItems: "center", color: "var(--accent-text)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <h1 style={{ margin: "0", fontSize: "30px", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" }}>Reset your password</h1>
                    <p style={{ margin: "0", color: "var(--muted)", fontSize: "17px" }}>Enter the email you signed up with. We’ll send you a link to choose a new password.</p>
                  </div>
                  <form aria-label="Password recovery" style={{ display: "flex", flexDirection: "column", gap: "20px" }} onSubmit={(e) => { e.preventDefault(); vals.send(); }} noValidate>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <label htmlFor="rc-email" style={{ fontWeight: "500" }}>Email</label>
                      <input id="rc-email" className="field" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={vals.error ? "true" : "false"} aria-describedby="rc-err" />
                      {vals.error && <span id="rc-err" role="alert" style={{ color: "var(--err, #B91C1C)", fontSize: "15px" }}>{vals.error}</span>}
                    </div>
                    <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>Send reset link</button>
                  </form>
                </div>
              </>
            )}
            {vals.isSent && (
              <>
                <div className="pop" role="status" aria-live="polite" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <span aria-hidden="true" style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--ok-bg)", display: "grid", placeItems: "center", color: "var(--ok)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7"></path>
                    </svg>
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <h1 style={{ margin: "0", fontSize: "30px", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" }}>Check your email</h1>
                    <p style={{ margin: "0", fontSize: "17px" }}>If an account exists for that address, a reset link is on its way. It can take a few minutes to arrive.</p>
                    <p style={{ margin: "0", color: "var(--muted)" }}>Your saved sign-ins for other websites are not affected by changing this password.</p>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <Link className="btn btn-primary" href="/sign-in">Back to sign in</Link>
                    {" "}
                    <button className="btn btn-ghost" type="button" onClick={vals.again}>Send another link</button>
                  </div>
                </div>
              </>
            )}
            <p style={{ margin: "0", paddingTop: "20px", borderTop: "1px solid var(--border)", color: "var(--muted)" }}>Remembered it? <Link className="link" href="/sign-in">Sign in</Link></p>
          </div>
        </main>
      </div>
    </>
  );
}
