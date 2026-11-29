'use client';

import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

function StepIcon({ icon }: { icon: string }) {
  if (icon === 'check') return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"></path></svg>;
  if (icon === 'cross') return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>;
  if (icon === 'stop') return <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"></rect></svg>;
  if (icon === 'warn') return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l9.5 17h-19L12 3z"></path><path d="M12 10v4M12 17.5h.01"></path></svg>;
  if (icon === 'dots') return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="6" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="18" cy="12" r="2"></circle></svg>;
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5-12-7.5z"></path></svg>;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function TaskDetailView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready || !vals.ready) return <div className="cb-taskdetail" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-taskdetail" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"history"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", padding: "32px clamp(16px, 4vw, 56px) 64px" }}>
          <div style={{ maxWidth: "1140px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
            <nav aria-label="Breadcrumb">
              <ol style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", gap: "8px", fontSize: "14px", color: "var(--muted)" }}>
                <li>
                  <Link className="link" href="/history">Task history</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Task details</li>
              </ol>
            </nav>
            {vals.missing ? (
              <section className="panel" style={{ alignItems: "flex-start" }}>
                <h1 style={{ margin: "0", fontSize: "26px", fontWeight: "600" }}>No tasks yet</h1>
                <p style={{ margin: "0", color: "var(--muted)" }}>Ask Cight to do something and its details will show up here.</p>
                <Link className="btn btn-primary" href="/dashboard">Open the assistant</Link>
              </section>
            ) : (
              <>
                <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "20px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "720px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                      <span className={`chip chip-${vals.outcome}`}>{vals.outcomeLabel}</span>
                      <span style={{ fontSize: "14px", color: "var(--muted)" }}>{vals.meta}</span>
                    </div>
                    <h1 style={{ margin: "0", fontSize: "30px", lineHeight: "1.2", letterSpacing: "-0.025em", fontWeight: "600", textWrap: "balance" }}>{vals.title}</h1>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <Link className="btn btn-ghost" href="/history"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M19 12H5M11 6l-6 6 6 6"></path> </svg>Back</Link>
                    {vals.isLive ? (
                      <Link className="btn btn-primary" href={vals.liveHref}>Follow this task</Link>
                    ) : (
                      <button className="btn btn-primary" type="button" onClick={vals.runAgain}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"></path> </svg>Run again</button>
                    )}
                  </div>
                </header>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "20px" }}>
                  <section className="panel" aria-labelledby="said-title">
                    <h2 id="said-title" style={{ margin: "0", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "600", color: "var(--muted)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>{vals.saidLabel}</h2>
                    <blockquote style={{ margin: "0", fontSize: "19px", lineHeight: "1.5" }}>“{vals.title}”</blockquote>
                    <button className="btn btn-ghost" type="button" onClick={vals.hearAgain} style={{ alignSelf: "flex-start", minHeight: "40px", fontSize: "14px" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M11 5L6 9H3v6h3l5 4V5z"></path> <path d="M15.5 8.5a5 5 0 0 1 0 7"></path> </svg>Hear it again</button>
                  </section>
                  <section className="panel" aria-labelledby="int-title" style={{ background: "var(--tint)", borderColor: "var(--tint-line)" }}>
                    <h2 id="int-title" style={{ margin: "0", display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "600", color: "var(--accent-text)" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"></path> </svg>How Cight understood it</h2>
                    <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 20px", fontSize: "15px" }}>
                      <dt style={{ color: "var(--muted)" }}>Goal</dt>
                      <dd style={{ margin: "0" }}>{vals.goal}</dd>
                      <dt style={{ color: "var(--muted)" }}>Website</dt>
                      <dd style={{ margin: "0" }}>{vals.website}</dd>
                      <dt style={{ color: "var(--muted)" }}>Looking for</dt>
                      <dd style={{ margin: "0" }}>{vals.lookingFor}</dd>
                      <dt style={{ color: "var(--muted)" }}>Conditions</dt>
                      <dd style={{ margin: "0" }}>{vals.conditions}</dd>
                      <dt style={{ color: "var(--muted)" }}>Needs approval?</dt>
                      <dd style={{ margin: "0" }}>{vals.needsApproval}</dd>
                    </dl>
                  </section>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
                  <section aria-labelledby="steps-title" style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                      <h2 id="steps-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600", letterSpacing: "-0.01em" }}>Execution steps</h2>
                      <span style={{ fontSize: "14px", color: "var(--muted)" }}>Every action was checked by the safety policy before it ran</span>
                    </div>
                    <ol className="tl">
                      {vals.steps.map((x: any) => (
                        <li key={x.id}>
                          <span className="time">{x.time}</span>
                          <span className={`node ${x.node}`}><StepIcon icon={x.icon} /></span>
                          <div className="step" style={{ display: "flex", flexDirection: "column", gap: x.hasTags ? "8px" : "4px" }}>
                            <strong style={{ fontWeight: "600" }}>{x.title}</strong>
                            {x.hasTags && (
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                                <span className="tag">{x.action}</span>
                                <span className="mono" style={{ fontSize: "13.5px", color: "var(--muted)" }}>{x.target}</span>
                                <span className={x.policyCls}>{x.policy}</span>
                              </div>
                            )}
                            {x.text && <span style={{ color: x.id === 'start' ? "var(--muted)" : "var(--text)" }}>{x.text}</span>}
                            {x.hasError && (
                              <div style={{ padding: "12px 14px", borderRadius: "10px", background: "var(--err-bg)", fontSize: "14px", display: "flex", flexDirection: "column", gap: "4px" }}>
                                <span style={{ color: "var(--err)", fontWeight: "600" }}>{x.errTitle}</span>
                                <span>{x.errText}</span>
                              </div>
                            )}
                            {x.note && <span style={{ fontSize: "14px", color: "var(--muted)" }}>{x.note}</span>}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                  <aside aria-label="Outcome" style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
                    <section className="panel" aria-labelledby="out-title">
                      <h2 id="out-title" style={{ margin: "0", fontSize: "16px", fontWeight: "600" }}>Outcome</h2>
                      <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.5" }}>{vals.outcomeText}</p>
                      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: "14px", paddingTop: "12px", borderTop: "1px solid var(--border)" }}>
                        <dt style={{ color: "var(--muted)" }}>Status</dt>
                        <dd style={{ margin: "0" }}>{vals.outcomeLabel}</dd>
                        <dt style={{ color: "var(--muted)" }}>Browser actions</dt>
                        <dd style={{ margin: "0" }}>{vals.actionsCount}</dd>
                        <dt style={{ color: "var(--muted)" }}>Errors</dt>
                        <dd style={{ margin: "0" }}>{vals.errorsText}</dd>
                        <dt style={{ color: "var(--muted)" }}>Approvals asked</dt>
                        <dd style={{ margin: "0" }}>{vals.approvalsText}</dd>
                      </dl>
                    </section>
                    <section className="panel" aria-labelledby="rec-title">
                      <h2 id="rec-title" style={{ margin: "0", fontSize: "16px", fontWeight: "600" }}>{vals.nextTitle}</h2>
                      <p style={{ margin: "0", color: "var(--muted)", fontSize: "15px" }}>{vals.nextText}</p>
                      <button className="btn btn-ghost" type="button" onClick={vals.nextPress} style={{ alignSelf: "flex-start" }}>{vals.nextAction}</button>
                    </section>
                  </aside>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
