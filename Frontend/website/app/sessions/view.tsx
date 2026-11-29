'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function SessionsView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-sessions" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-sessions" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"sessions"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px clamp(16px, 4vw, 56px) 64px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
            <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "620px" }}>
                <h1 style={{ margin: "0", fontSize: "32px", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" }}>Browser sessions</h1>
                <p style={{ margin: "0", color: "var(--muted)" }}>Each session is a managed browser with its own saved profile, so sign-ins and open pages carry over. Only you can see or use your sessions.</p>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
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
                <button className="btn btn-primary" type="button" onClick={vals.startNew}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"> <path d="M12 5v14M5 12h14"></path> </svg>Start new session</button>
              </div>
            </header>
            <p role="status" aria-live="polite" style={{ margin: "0", minHeight: "0" }}>{vals.announce}</p>
            <section aria-labelledby="active-title" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <h2 id="active-title" style={{ margin: "0", fontSize: "18px", fontWeight: "600" }}>Open sessions</h2>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>{vals.openCount}</span>
              </div>
              <ul style={{ margin: "0", padding: "0", listStyle: "none", border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)", overflow: "hidden" }}>
                {(vals.openSessions || []).map((s: any, _i0: number) => (
                  <Fragment key={s.id}>
                    <li className={`srow ${s.anim}`}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "10px", border: "1px solid var(--border)", display: "grid", placeItems: "center", color: "var(--muted)", flexShrink: "0" }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3" y="4" width="18" height="16" rx="2"></rect>
                          <path d="M3 9h18M7 6.5h.01M10 6.5h.01"></path>
                        </svg>
                      </div>
                      <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "6px" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                          <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>{s.title}</h3>
                          <span className={`chip ${s.chip}`}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "currentColor" }}></span>{s.status}</span>
                        </div>
                        <span className="mono" style={{ fontSize: "13px", color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.url}</span>
                        {s.isError && (
                          <>
                            <span style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "14px", color: "var(--err)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "3px" }}> <path d="M12 3l9.5 17h-19L12 3z"></path> <path d="M12 10v4M12 17.5h.01"></path> </svg>The browser profile could not be restored. Repair creates a fresh profile; your saved passwords are not affected.</span>
                          </>
                        )}
                      </div>
                      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(2, auto)", gap: "2px 20px", fontSize: "14px" }}>
                        <dt style={{ color: "var(--muted)" }}>Last activity</dt>
                        <dt style={{ color: "var(--muted)" }}>Profile</dt>
                        <dd style={{ margin: "0" }}>{s.last}</dd>
                        <dd style={{ margin: "0" }}>{s.profile} · {s.tasksText}</dd>
                      </dl>
                      <div style={{ display: "flex", gap: "8px", marginLeft: "auto" }}>
                        {s.canContinue && (
                          <>
                            <button className="btn btn-ghost" type="button" onClick={s.cont} aria-label={`Continue session: ${s.title}`}>Continue<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12h14M13 6l6 6-6 6"></path> </svg></button>
                          </>
                        )}
                        {s.isError && (
                          <>
                            <button className="btn btn-ghost" type="button" onClick={s.repair}>Repair profile</button>
                          </>
                        )}
                        <button className="btn btn-quiet" type="button" onClick={s.rename} aria-label={`Rename session: ${s.title}`}>Rename</button>
                        <button className="btn btn-quiet" type="button" onClick={s.close} aria-label={`Close session: ${s.title}`}>Close</button>
                      </div>
                    </li>
                  </Fragment>
                ))}
              </ul>
              {vals.noOpen && (
                <>
                  <p style={{ margin: "0", padding: "24px", border: "1px dashed var(--border-strong)", borderRadius: "14px", color: "var(--muted)", textAlign: "center" }}>No open sessions. Start a new one, or say “start a new session”.</p>
                </>
              )}
            </section>
            <section aria-labelledby="prev-title" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <h2 id="prev-title" style={{ margin: "0", fontSize: "18px", fontWeight: "600" }}>Previous sessions</h2>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Closed sessions keep their task history</span>
              </div>
              <div style={{ border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)", overflowX: "auto" }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">Session</th>
                      <th scope="col">Status</th>
                      <th scope="col">Tasks</th>
                      <th scope="col">Last activity</th>
                      <th scope="col">
                        <span className="sr-only">Actions</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(vals.closedSessions || []).map((c: any, _i0: number) => (
                      <Fragment key={c.id}>
                        <tr className={c.anim}>
                          <td className="td-main">
                            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                              <span style={{ fontWeight: "500" }}>{c.title}</span>
                              <span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>{c.url}</span>
                            </div>
                          </td>
                          <td data-label="Status">
                            <span className="chip chip-closed">Closed</span>
                          </td>
                          <td data-label="Tasks">{c.tasks}</td>
                          <td data-label="Last activity" style={{ color: "var(--muted)" }}>{c.last}</td>
                          <td className="td-actions" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                            <span style={{ display: "inline-flex", gap: "16px", alignItems: "center" }}>
                              <Link className="link" href={c.href} style={{ fontSize: "14px" }}>View tasks</Link>
                              <button className="link" type="button" onClick={c.reopen} style={{ fontSize: "14px", background: "none", border: "0", padding: "0", cursor: "pointer", fontFamily: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}>Reopen</button>
                              <button className="link" type="button" onClick={c.remove} style={{ fontSize: "14px", background: "none", border: "0", padding: "0", cursor: "pointer", fontFamily: "inherit", textDecoration: "underline", textUnderlineOffset: "3px", color: "var(--err)" }}>Delete</button>
                            </span>
                          </td>
                        </tr>
                      </Fragment>
                    ))}
                  </tbody>
                </table>
                {vals.noClosed && <p style={{ margin: "0", padding: "20px", color: "var(--muted)", textAlign: "center" }}>No closed sessions yet.</p>}
              </div>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
