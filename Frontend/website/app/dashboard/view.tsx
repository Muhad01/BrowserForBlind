'use client';

import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

const Check = ({ size = 16, color = 'var(--ok)' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7"></path>
  </svg>
);
const Cross = ({ size = 14, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18"></path>
  </svg>
);
const CightAvatar = () => (
  <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
    <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.4" strokeLinecap="round"></path>
  </svg>
);
const Speaker = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5L6 9H3v6h3l5 4V5z"></path>
    <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
  </svg>
);

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function DashboardView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-dashboard" data-theme={vals.theme} style={{ minHeight: '100vh' }}></div>;
  return (
    <>
      <div className="cb-dashboard" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"assistant"} theme={vals.theme} />
        </div>
        <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column" }}>
          <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "20px clamp(16px, 3vw, 32px)", borderBottom: "1px solid var(--border)", background: "var(--bg)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
              <span style={{ fontSize: "13px", color: "var(--muted)" }}>Current session</span>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
                <h1 style={{ margin: "0", fontSize: "22px", lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.02em" }}>{vals.sessionTitle}</h1>
                {vals.hasSession && (
                  <span className="chip chip-ok"><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "currentColor" }}></span>Session active</span>
                )}
                {vals.hasChip && (
                  <span className={`chip ${vals.chipCls}`} role="status">
                    {vals.chipSpin && <span className="spin"></span>}
                    {vals.chipCls === 'chip-err' && <Cross />}
                    {vals.chipText}
                  </span>
                )}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Link className="btn btn-ghost" href="/describe"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path> <circle cx="12" cy="12" r="3"></circle> </svg>Describe this page</Link>
              <button className="icon-btn" type="button" aria-label={vals.themeLabel} onClick={vals.toggleTheme}>
                {vals.isDark && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>
                  </svg>
                )}
                {vals.isLight && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>
                  </svg>
                )}
              </button>
            </div>
          </header>
          <div style={{ flex: "1", display: "flex", flexWrap: "wrap", minHeight: "0" }}>
            <section aria-label="Conversation" style={{ flex: "999 1 480px", minWidth: "0", display: "flex", flexDirection: "column" }}>
              <div className="convo" role="log" aria-live="polite" aria-label="Conversation with Cight" style={{ flex: "1", padding: "32px clamp(16px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: "28px", maxWidth: "860px", width: "100%", margin: "0 auto" }}>
                <p style={{ margin: "0", alignSelf: "center", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "var(--muted)" }}><Check color="var(--ok)" />{vals.sessionReady}</p>

                {vals.isEmpty && (
                  <div className="msg-in" style={{ display: "flex", flexDirection: "column", gap: "14px", alignItems: "center", textAlign: "center", padding: "24px 0" }}>
                    <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.02em" }}>What would you like to do?</h2>
                    <p style={{ margin: "0", color: "var(--muted)" }}>Press the microphone, type below, or try one of these:</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", maxWidth: "680px" }}>
                      {vals.suggestions.map((sg: any) => (
                        <button key={sg.text} className="btn btn-ghost" type="button" onClick={sg.run} style={{ minHeight: "40px", fontSize: "14px", whiteSpace: "normal", textAlign: "left" }}>“{sg.text}”</button>
                      ))}
                    </div>
                  </div>
                )}

                {vals.blocks.map((b: any) => (
                  <div key={b.id} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                    <div className="msg-in" style={{ alignSelf: "flex-end", maxWidth: "min(78%, 560px)", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
                      <div style={{ padding: "14px 18px", borderRadius: "14px 14px 4px 14px", background: "var(--bg2)", border: "1px solid var(--border)", fontSize: "17px", lineHeight: "1.5" }}>{b.userText}</div>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--muted)" }}>
                        {b.isVoice ? (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>
                        ) : (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="2" y="6" width="20" height="12" rx="2"></rect> <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"></path> </svg>
                        )}
                        {b.userMeta}
                      </span>
                    </div>
                    {b.introText && (
                      <div className="msg-in" style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <CightAvatar />
                          <span style={{ fontWeight: "600", fontSize: "14px" }}>Cight</span>
                          <span style={{ fontSize: "13px", color: "var(--muted)" }}>{b.introAt}</span>
                        </div>
                        <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6" }}>{b.introText}</p>
                        {b.hasActions && (
                          <div style={{ border: "1px solid var(--border)", borderRadius: "12px", background: "var(--card)", overflow: "hidden" }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "10px 14px", borderBottom: "1px solid var(--border)", fontSize: "13px", color: "var(--muted)" }}>
                              <span style={{ fontWeight: "600", color: "var(--text)" }}>Browser actions</span>
                              <span>{b.actionsSummary}</span>
                            </div>
                            <ol className="mono" style={{ margin: "0", padding: "6px 0", listStyle: "none", fontSize: "13.5px" }}>
                              {b.actions.map((a: any, i: number) => (
                                <li key={i} className="msg-in" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 14px" }}>
                                  {a.isOk && <Check />}
                                  {a.isFail && <Cross size={16} color="var(--err)" />}
                                  {a.isRun && <span className="spin"></span>}
                                  <span style={{ color: "var(--muted)", width: "72px", flexShrink: "0" }}>{a.action}</span>
                                  <span style={{ minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.target}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </div>
                    )}
                    {b.later.map((m: any) => (
                      <div key={m.id}>
                        {m.isNotice && (
                          <div className="msg-in" role="status" style={{ display: "flex", gap: "14px", alignItems: "flex-start", padding: "16px 18px", borderRadius: "12px", border: "1px solid var(--err)", background: "var(--err-bg)" }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--err)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "1px" }}>
                              <rect x="6" y="6" width="12" height="12" rx="2"></rect>
                            </svg>
                            <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                              <strong style={{ fontSize: "16px" }}>Task cancelled</strong>
                              <span style={{ color: "var(--text)" }}>I stopped where I was. Nothing else will be clicked or typed.</span>
                            </div>
                            <button className="btn btn-ghost" type="button" onClick={m.restart} style={{ minHeight: "40px", fontSize: "14px" }}>Start again</button>
                          </div>
                        )}
                        {m.isMsg && (
                          <div className="msg-in" style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "10px", ...(m.isWarn ? { padding: "16px 18px", borderRadius: "12px", border: "1px solid var(--tint-line)", background: "var(--tint)" } : {}) }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                              <CightAvatar />
                              <span style={{ fontWeight: "600", fontSize: "14px" }}>Cight</span>
                              <span style={{ fontSize: "13px", color: "var(--muted)" }}>{m.at}</span>
                            </div>
                            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6" }}>{m.text}</p>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                              <button className="btn btn-ghost" type="button" onClick={m.readAgain} style={{ minHeight: "40px", fontSize: "14px" }}><Speaker />Read again</button>
                              {m.hasLink && (
                                <Link className={m.isWarn ? 'btn btn-primary' : 'btn btn-ghost'} href={m.href} style={{ minHeight: "40px", fontSize: "14px" }}>{m.linkLabel}</Link>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className={`dock is-${vals.voice}`} style={{ position: "sticky", bottom: "0", borderTop: "1px solid var(--border)", background: "var(--bg)", padding: "20px clamp(16px, 3vw, 40px) 24px" }}>
                <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div className="voice-card" style={{ display: "flex", alignItems: "center", gap: "20px", padding: "16px 20px", borderRadius: "14px", border: "1px solid var(--border)", background: "var(--card)", boxShadow: "var(--shadow)" }}>
                    <button className="mic" type="button" onClick={vals.micPress} aria-label={vals.micLabel} aria-pressed={vals.micPressed}>
                      {vals.showMicIcon && (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                          <rect x="9" y="3" width="6" height="11" rx="3"></rect>
                          <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path>
                        </svg>
                      )}
                      {vals.isSpeaking && (
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M11 5L6 9H3v6h3l5 4V5z"></path>
                          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path>
                        </svg>
                      )}
                    </button>
                    <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <span role="status" aria-live="polite" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".02em", color: vals.stateColor }}>{vals.stateLabel}</span>
                      {vals.isListening && (
                        <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.4", color: vals.transcript ? "var(--text)" : "var(--muted)" }}>{vals.transcript || 'Go ahead, I’m listening…'}<span className="caret" aria-hidden="true"></span></p>
                      )}
                      {vals.isProcessing && (
                        <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.4", color: "var(--muted)" }}>“{vals.heard}”</p>
                      )}
                      {vals.isSpeaking && (
                        <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.4", overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{vals.spoken}</p>
                      )}
                      {vals.isIdle && (
                        <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.4", color: "var(--muted)" }}>Press the microphone and say what you need.</p>
                      )}
                      {vals.isMicError && (
                        <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.45" }}>{vals.micError}</p>
                      )}
                    </div>
                    {vals.isProcessing && (
                      <div className="dots" aria-hidden="true">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    )}
                    {vals.showWave && (
                      <div className="wave" aria-hidden="true">
                        {[14, 26, 38, 22, 32, 18, 36, 24, 30, 16, 28, 12].map((h, i) => <i key={i} style={{ height: h + "px" }}></i>)}
                      </div>
                    )}
                  </div>
                  <form style={{ display: "flex", flexWrap: "wrap", gap: "10px" }} onSubmit={(e) => { e.preventDefault(); vals.send(); }}>
                    <label htmlFor="cmd" className="sr-only">Type a command instead of speaking</label>
                    <input id="cmd" className="field" type="text" placeholder="Or type a command…" autoComplete="off" value={vals.cmd} onChange={vals.onCmd} style={{ flex: "1 1 280px", width: "auto" }} />
                    <button className="btn btn-primary" type="submit" disabled={vals.sendDisabled} style={{ opacity: vals.sendDisabled ? 0.6 : 1 }}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M12 19V5M5 12l7-7 7 7"></path> </svg>Send</button>
                    <button className="btn btn-stop" type="button" onClick={vals.stopTask} disabled={vals.stopDisabled}><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"> <rect x="6" y="6" width="12" height="12" rx="2"></rect> </svg>Stop task</button>
                  </form>
                  <p style={{ margin: "0", fontSize: "13px", color: "var(--muted)" }}>Say “stop” to cancel · “describe the page” to hear what is on screen · “repeat” to hear the last update again · Space starts listening, Esc stops the task</p>
                </div>
              </div>
            </section>
            <aside className="dash-aside" aria-label="Browser session and task progress" style={{ flex: "1 1 340px", minWidth: "0", borderLeft: "1px solid var(--border)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "32px", background: "var(--bg)" }}>
              <section aria-labelledby="bs-title" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                  <h2 id="bs-title" style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Current browser view</h2>
                  <Link className="link" href="/sessions" style={{ fontSize: "14px" }}>All sessions</Link>
                </div>
                <figure style={{ margin: "0", border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden", background: "var(--card)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 10px", borderBottom: "1px solid var(--border)", background: "var(--bg2)" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="10" rx="2"></rect>
                      <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
                    </svg>
                    <span className="mono" style={{ fontSize: "12px", color: "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{vals.url}</span>
                  </div>
                  {vals.isProducts && (
                    <div aria-hidden="true" style={{ padding: "12px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
                      {vals.products.map((p: any) => (
                        <div key={p.name} className={p.cls}>
                          <div style={{ height: "44px", borderRadius: "5px", background: "var(--bg2)" }}></div>
                          <span style={{ fontWeight: "600", lineHeight: "1.25" }}>{p.name}</span>
                          <span>{p.price}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {vals.isArticle && (
                    <div aria-hidden="true" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      <span style={{ fontWeight: "600", fontSize: "15px" }}>{vals.pageTitle}</span>
                      <div style={{ height: "70px", borderRadius: "6px", background: "var(--bg2)" }}></div>
                      {[92, 80, 86, 60].map((w) => <div key={w} style={{ height: "8px", width: w + "%", borderRadius: "3px", background: "var(--border)" }}></div>)}
                    </div>
                  )}
                  {vals.isBlank && (
                    <div aria-hidden="true" style={{ height: "150px", display: "grid", placeItems: "center", color: "var(--muted)", fontSize: "13px" }}>about:blank</div>
                  )}
                  <figcaption style={{ padding: "10px 12px", borderTop: "1px solid var(--border)", fontSize: "13px", color: "var(--muted)" }}>{vals.figcaption}</figcaption>
                </figure>
                <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto 1fr", gap: "8px 16px", fontSize: "14px" }}>
                  <dt style={{ color: "var(--muted)" }}>Session</dt>
                  <dd style={{ margin: "0" }}>{vals.activeSince}</dd>
                  <dt style={{ color: "var(--muted)" }}>Profile</dt>
                  <dd style={{ margin: "0" }}>{vals.profile}</dd>
                  <dt style={{ color: "var(--muted)" }}>Mode</dt>
                  <dd style={{ margin: "0" }}>{vals.mode}</dd>
                </dl>
              </section>
              <section aria-labelledby="tp-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
                    <h2 id="tp-title" style={{ margin: "0", fontSize: "15px", fontWeight: "600" }}>Task progress</h2>
                    <span style={{ fontSize: "14px", color: "var(--muted)" }}>{vals.progressText}</span>
                  </div>
                  <div className="bar" role="progressbar" aria-label="Task progress" aria-valuemin={0} aria-valuemax={vals.progressMax} aria-valuenow={vals.progressNow}>
                    <span style={{ width: vals.progressWidth, transition: "width .4s ease" }}></span>
                  </div>
                </div>
                {vals.noTimeline && <p style={{ margin: "0", fontSize: "14px", color: "var(--muted)" }}>Steps appear here as Cight works.</p>}
                <ol className="tl">
                  {vals.timeline.map((x: any) => (
                    <li key={x.id} className={x.cls}>
                      <span className="node">
                        {x.isDone && <Check size={14} color="currentColor" />}
                        {x.isRun && <span className="spin"></span>}
                        {x.isStop && <Cross size={12} />}
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <span style={{ fontWeight: x.labelWeight, color: x.labelColor }}>{x.label}</span>
                        <span style={{ fontSize: "13px", color: x.subColor }}>{x.sub}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <Link className="link" href={vals.detailsHref} style={{ fontSize: "14px" }}>Open task details</Link>
              </section>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
