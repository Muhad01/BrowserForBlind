'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function HistoryView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-history" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-history" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"history"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px clamp(16px, 4vw, 56px) 64px" }}>
          <div style={{ maxWidth: "1140px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "620px" }}>
                <h1 style={{ margin: "0", fontSize: "32px", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" }}>Task history</h1>
                <p style={{ margin: "0", color: "var(--muted)" }}>Every task you have asked for, what happened, and why. Say “what did you do last?” to hear the most recent one.</p>
              </div>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button className="btn-clear" type="button" onClick={vals.clearAll}>Clear history</button>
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
            </header>
            {vals.hasSession && (
              <p style={{ margin: "0", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", fontSize: "15px" }}>Showing tasks from <strong>{vals.sessionTitle}</strong><button className="btn-clear" type="button" onClick={vals.clearSession}>Show all sessions</button></p>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div className="seg" role="group" aria-label="Filter tasks by status">
                {(vals.filters || []).map((f: any, _i0: number) => (
                  <Fragment key={_i0}>
                    <button type="button" aria-pressed={f.pressed} onClick={f.pick}>{f.label}<span className="count">{f.count}</span></button>
                  </Fragment>
                ))}
              </div>
              <div style={{ position: "relative", flex: "0 1 320px" }}>
                <label htmlFor="task-search" className="sr-only">Search tasks</label>
                {" "}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", left: "13px", top: "13px" }}>
                  <circle cx="11" cy="11" r="7"></circle>
                  <path d="M20 20l-4-4"></path>
                </svg>
                {" "}
                <input id="task-search" className="field" type="search" placeholder="Search tasks" value={vals.query} onChange={vals.onQuery} style={{ width: "100%" }} />
              </div>
            </div>
            <p className="sr-only" role="status" aria-live="polite">{vals.resultText}</p>
            <div style={{ position: "relative", border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)", overflowX: "auto" }}>
              <table className="table" style={{ minWidth: "820px" }}>
                <caption className="sr-only">Tasks, newest first</caption>
                <thead>
                  <tr>
                    <th scope="col">Task</th>
                    <th scope="col">Status</th>
                    <th scope="col">Session</th>
                    <th scope="col">Steps</th>
                    <th scope="col">When</th>
                    <th scope="col">
                      <span className="sr-only">Details</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(vals.rows || []).map((t: any, _i0: number) => (
                    <Fragment key={t.id}>
                      <tr className="fade">
                        <td className="td-main" style={{ maxWidth: "420px" }}>
                          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                            <span title={t.sourceLabel} style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--bg2)", display: "grid", placeItems: "center", color: "var(--muted)", flexShrink: "0" }}>
                              {t.isVoice && (
                                <>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                    <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                                  </svg>
                                </>
                              )}
                              {t.isTyped && (
                                <>
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                    <rect x="2" y="6" width="20" height="12" rx="2"></rect>
                                    <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path>
                                  </svg>
                                </>
                              )}
                              <span className="sr-only">{t.sourceLabel}</span>
                            </span>
                            <div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
                              <span style={{ fontWeight: "500", lineHeight: "1.4" }}>{t.title}</span>
                              {" "}
                              <span style={{ fontSize: "14px", color: t.noteColor }}>{t.note}</span>
                            </div>
                          </div>
                        </td>
                        <td data-label="Status">
                          <span className={`chip chip-${t.status}`}>{" "}{t.isCompleted && ( <> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg> </> )} {t.isFailed && ( <> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M12 3l9.5 17h-19L12 3z"></path> <path d="M12 10v4M12 17.5h.01"></path> </svg> </> )} {t.isCancelled && ( <> <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <rect x="5" y="5" width="14" height="14" rx="2"></rect> </svg> </> )} {t.isRunning && <span className="spin" aria-hidden="true"></span>} {t.statusLabel}</span>
                        </td>
                        <td data-label="Session" style={{ whiteSpace: "nowrap", color: "var(--muted)" }}>{t.session}</td>
                        <td data-label="Steps" className="mono" style={{ whiteSpace: "nowrap" }}>{t.steps}</td>
                        <td data-label="When" style={{ whiteSpace: "nowrap" }}>
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <span>{t.when}</span>
                            <span style={{ fontSize: "13px", color: "var(--muted)" }}>{t.duration}</span>
                          </div>
                        </td>
                        <td className="td-actions" style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                          <span style={{ display: "inline-flex", gap: "16px", alignItems: "center" }}><Link className="link" href={t.href} aria-label={`View details: ${t.title}`}>View details</Link><button className="btn-clear" type="button" onClick={t.remove} aria-label={`Remove from history: ${t.title}`}>Remove</button></span>
                        </td>
                      </tr>
                    </Fragment>
                  ))}
                </tbody>
              </table>
              {vals.noRows && <p style={{ margin: "0", padding: "28px", color: "var(--muted)", textAlign: "center" }}>{vals.emptyText}</p>}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
