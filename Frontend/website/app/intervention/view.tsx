'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function InterventionView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-intervention" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-intervention" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"assistant"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column" }}>
          <div role="status" aria-live="assertive" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 20px", padding: "16px clamp(16px, 3vw, 40px)", background: "var(--warn-bg)", borderBottom: "1px solid var(--border)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontWeight: "600", color: "var(--warn)" }}><span className="pause-dot" aria-hidden="true"></span>Automation paused</span>
            {" "}
            <span>Nothing will be clicked or typed until you say “resume”.</span>
            {" "}
            <span className="mono" style={{ marginLeft: "auto", fontSize: "14px", color: "var(--muted)" }}>{vals.pausedFor}</span>
          </div>
          <div style={{ flex: "1", padding: "40px clamp(16px, 4vw, 56px) 56px" }}>
            <div style={{ maxWidth: "1180px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start" }}>
              <section aria-labelledby="iv-title" style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600", letterSpacing: ".06em", textTransform: "uppercase", color: "var(--accent-text)" }}>Your turn</span>
                  <h1 id="iv-title" style={{ margin: "0", fontSize: "clamp(28px, 3vw, 36px)", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600", textWrap: "balance" }}>{vals.k.title}</h1>
                  <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>{vals.k.lead}</p>
                </div>
                <ol className="steps">
                  <li className="here">
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "6px" }}>
                      <strong style={{ fontSize: "17px" }}>{vals.k.s1}</strong>
                      <span style={{ color: "var(--muted)" }}>{vals.k.s1d}</span>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "6px" }}>
                      <strong style={{ fontSize: "17px" }}>{vals.k.s2}</strong>
                      <span style={{ color: "var(--muted)" }}>{vals.k.s2d}</span>
                    </div>
                  </li>
                  <li>
                    <div style={{ display: "flex", flexDirection: "column", gap: "4px", paddingTop: "6px" }}>
                      <strong style={{ fontSize: "17px" }}>Tell me when you're done</strong>
                      <span style={{ color: "var(--muted)" }}>Say “resume”, or press the button below. I'll check the page before carrying on.</span>
                    </div>
                  </li>
                </ol>
                {vals.isWaiting && (
                  <>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      <button className="btn btn-primary" type="button" onClick={vals.resume}><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <path d="M8 5.5v13l11-6.5-11-6.5z"></path> </svg>I'm done — resume task</button>
                      {" "}
                      <button className="btn btn-ghost" type="button" onClick={vals.front}>Bring the browser to the front</button>
                      {" "}
                      <button className="btn btn-quiet" type="button" onClick={vals.cancel}>Cancel task</button>
                    </div>
                  </>
                )}
                {vals.hint && <p role="status" style={{ margin: "0", fontSize: "15px", color: "var(--accent-text)", fontWeight: "600" }}>{vals.hint}</p>}
                {vals.isCancelled && (
                  <div role="status" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px", padding: "16px 18px", borderRadius: "12px", background: "var(--bg2)" }}>
                    <span style={{ flex: "1 1 240px" }}><strong>This task was cancelled.</strong> Nothing else will be clicked or typed.</span>
                    <Link className="btn btn-ghost" href="/dashboard" style={{ minHeight: "44px", fontSize: "15px" }}>Back to the assistant</Link>
                  </div>
                )}
                {vals.isChecking && (
                  <>
                    <div role="status" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 18px", borderRadius: "12px", border: "1px solid var(--tint-line)", background: "var(--tint)", color: "var(--accent-text)", fontWeight: "600" }}><span className="spin" aria-hidden="true"></span>Checking the page before continuing…</div>
                  </>
                )}
                {vals.isResumed && (
                  <>
                    <div role="status" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 16px", padding: "16px 18px", borderRadius: "12px", background: "var(--ok-bg)" }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7"></path>
                      </svg>
                      {" "}
                      <span style={{ flex: "1 1 240px" }}><strong>Thanks — the check passed.</strong> The page is what I expected, so I've resumed the task.</span>
                      {" "}
                      <Link className="btn btn-ghost" href="/dashboard" style={{ minHeight: "44px", fontSize: "15px" }}>Back to the assistant</Link>
                    </div>
                  </>
                )}
                <p style={{ margin: "0", paddingTop: "20px", borderTop: "1px solid var(--border)", fontSize: "15px", color: "var(--muted)" }}>{vals.k.note}</p>
              </section>
              <figure style={{ flex: "1 1 420px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ border: "1px solid var(--border)", borderRadius: "14px", overflow: "hidden", background: "var(--card)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", borderBottom: "1px solid var(--border)", background: "var(--bg2)" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                    {" "}
                    <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{vals.k.url}</span>
                  </div>
                  <div style={{ padding: "36px 28px 44px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}>
                    <div aria-hidden="true" style={{ width: "100%", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "8px", opacity: ".55" }}>
                      <div style={{ height: "14px", width: "55%", borderRadius: "4px", background: "var(--border-strong)" }}></div>
                      <div style={{ height: "10px", width: "80%", borderRadius: "4px", background: "var(--bg2)" }}></div>
                    </div>
                    {vals.isCaptcha && (
                      <>
                        <div className="hl" style={{ width: "100%", maxWidth: "340px", padding: "20px", border: "1px solid var(--border-strong)", borderRadius: "10px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "16px" }}>
                          <span style={{ fontWeight: "600" }}>Security check</span>
                          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <input id="human" type="checkbox" checked={vals.human} onChange={vals.toggleHuman} style={{ width: "24px", height: "24px", accentColor: "var(--accent)" }} />
                            <label htmlFor="human">Confirm you're a person</label>
                          </div>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button type="button" style={{ minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid var(--border-strong)", background: "var(--bg2)", color: "var(--text)", font: "500 14px 'Plus Jakarta Sans',sans-serif" }}>Audio challenge</button>
                            <button type="button" style={{ minHeight: "40px", padding: "0 12px", borderRadius: "8px", border: "1px solid var(--border-strong)", background: "var(--bg2)", color: "var(--text)", font: "500 14px 'Plus Jakarta Sans',sans-serif" }} onClick={vals.newChallenge}>New challenge</button>
                          </div>
                        </div>
                      </>
                    )}
                    {vals.isMfa && (
                      <>
                        <div className="hl" style={{ width: "100%", maxWidth: "380px", padding: "22px", border: "1px solid var(--border-strong)", borderRadius: "10px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "14px" }}>
                          <span style={{ fontWeight: "600" }}>Enter your verification code</span>
                          {" "}
                          <span style={{ fontSize: "14px", color: "var(--muted)" }}>We sent a 6-digit code to the phone ending in 21.</span>
                          <div role="group" aria-label="Verification code" style={{ display: "flex", gap: "8px" }}>
                            <input id="code-0" className="code" aria-label="Digit 1" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[0]} onChange={vals.onDigit(0)} onKeyDown={vals.onDigitKey(0)} />
                            <input id="code-1" className="code" aria-label="Digit 2" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[1]} onChange={vals.onDigit(1)} onKeyDown={vals.onDigitKey(1)} />
                            <input id="code-2" className="code" aria-label="Digit 3" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[2]} onChange={vals.onDigit(2)} onKeyDown={vals.onDigitKey(2)} />
                            <input id="code-3" className="code" aria-label="Digit 4" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[3]} onChange={vals.onDigit(3)} onKeyDown={vals.onDigitKey(3)} />
                            <input id="code-4" className="code" aria-label="Digit 5" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[4]} onChange={vals.onDigit(4)} onKeyDown={vals.onDigitKey(4)} />
                            <input id="code-5" className="code" aria-label="Digit 6" maxLength={1} inputMode="numeric" autoComplete="one-time-code" value={vals.code[5]} onChange={vals.onDigit(5)} onKeyDown={vals.onDigitKey(5)} />
                          </div>
                          <button type="button" style={{ alignSelf: "flex-start", minHeight: "40px", padding: "0 14px", borderRadius: "8px", border: "0", background: "var(--text)", color: "var(--bg)", font: "600 14px 'Plus Jakarta Sans',sans-serif" }} onClick={vals.verify}>Verify</button>
                        </div>
                      </>
                    )}
                    <div aria-hidden="true" style={{ width: "100%", maxWidth: "320px", display: "flex", flexDirection: "column", gap: "8px", opacity: ".55" }}>
                      <div style={{ height: "10px", width: "90%", borderRadius: "4px", background: "var(--bg2)" }}></div>
                      <div style={{ height: "10px", width: "70%", borderRadius: "4px", background: "var(--bg2)" }}></div>
                    </div>
                  </div>
                </div>
                <figcaption style={{ fontSize: "14px", color: "var(--muted)" }}>The live browser page. The part that needs you is outlined in orange.</figcaption>
              </figure>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
