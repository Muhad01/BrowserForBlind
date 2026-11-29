'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function ConfirmView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-confirm" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-confirm" data-theme={vals.theme} style={{ position: "relative", minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div aria-hidden="true" style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"assistant"} theme={vals.theme} />
        </div>
        <div aria-hidden="true" style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "24px 32px", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.02em" }}>{vals.sessionTitle}</span>
            {" "}
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "28px", padding: "0 10px", borderRadius: "6px", fontSize: "13px", fontWeight: "500", background: "var(--warn-bg)", color: "var(--warn)" }}>Waiting for your confirmation</span>
          </div>
          <div style={{ flex: "1", padding: "32px 40px", display: "flex", flexDirection: "column", gap: "24px", maxWidth: "860px" }}>
            <div className="skel" style={{ alignSelf: "flex-end", width: "52%", height: "60px" }}></div>
            <div className="skel" style={{ width: "72%", height: "84px" }}></div>
            <div className="skel" style={{ width: "64%", height: "120px" }}></div>
            <div className="skel" style={{ alignSelf: "flex-end", width: "40%", height: "48px" }}></div>
          </div>
        </div>
        <div style={{ position: "absolute", inset: "0", background: "var(--scrim)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px" }}>
          {vals.isOpen && (
            <>
              <section className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="cf-title" aria-describedby="cf-desc" style={{ width: "100%", maxWidth: "620px", maxHeight: "100%", overflowY: "auto", background: "var(--elev)", border: "1px solid var(--border)", borderRadius: "18px", boxShadow: "0 24px 64px rgba(0,0,0,.24)", display: "flex", flexDirection: "column" }}>
                <div style={{ padding: "28px 32px 0", display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "30px", padding: "0 12px", borderRadius: "7px", background: "var(--tint)", border: "1px solid var(--tint-line)", color: "var(--accent-text)", fontSize: "14px", fontWeight: "600" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M12 3l8 3v6c0 4.5-3.4 8.1-8 9-4.6-.9-8-4.5-8-9V6l8-3z"></path> <path d="M12 9v4M12 16h.01"></path> </svg>Needs your approval</span>
                    {" "}
                    <span style={{ fontSize: "14px", color: "var(--muted)" }}>Task paused · nothing has been sent</span>
                  </div>
                  <h2 id="cf-title" style={{ margin: "0", fontSize: "26px", lineHeight: "1.25", letterSpacing: "-0.02em", fontWeight: "600", textWrap: "balance" }}>{vals.c.title}</h2>
                  <p id="cf-desc" style={{ margin: "0", fontSize: "18px", lineHeight: "1.55" }}>{vals.c.what}</p>
                </div>
                <dl style={{ margin: "22px 32px 0", padding: "18px 20px", borderRadius: "12px", background: "var(--bg2)", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 20px", fontSize: "15px" }}>
                  {(vals.c.facts || []).map((f: any, _i0: number) => (
                    <Fragment key={_i0}>
                      <dt style={{ color: "var(--muted)" }}>{f.k}</dt>
                      <dd style={{ margin: "0", fontWeight: "500", minWidth: "0", overflowWrap: "anywhere" }}>{f.v}</dd>
                    </Fragment>
                  ))}
                </dl>
                <div style={{ margin: "18px 32px 0", display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "2px" }}>
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 8h.01M11 12h1v5h1"></path>
                  </svg>
                  <p style={{ margin: "0", fontSize: "15px" }}><strong>Why I'm asking:</strong> {vals.c.why}</p>
                </div>
                <div style={{ padding: "24px 32px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", flexWrap: "wrap-reverse", gap: "12px" }}>
                    <button className="btn btn-ghost" type="button" onClick={vals.cancel} style={{ flex: "1 1 200px" }}>{vals.c.no}</button>
                    {" "}
                    <button className="btn btn-primary" type="button" onClick={vals.confirm} style={{ flex: "1 1 200px" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 12.5l4.5 4.5L19 7"></path> </svg>{vals.c.yes}</button>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px", fontSize: "14px", color: "var(--muted)" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}><span className="ear" aria-hidden="true"> <i style={{ height: "8px" }}></i> <i style={{ height: "16px" }}></i> <i style={{ height: "12px" }}></i> <i style={{ height: "18px" }}></i> <i style={{ height: "10px" }}></i> </span>Listening — say “confirm” or “cancel”</span>
                    {" "}
                    <span role="timer">{vals.expiry}</span>
                  </div>
                </div>
              </section>
            </>
          )}
          {vals.noRequest && (
            <section className="dialog" role="status" style={{ width: "100%", maxWidth: "520px", background: "var(--elev)", border: "1px solid var(--border)", borderRadius: "18px", boxShadow: "0 24px 64px rgba(0,0,0,.24)", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
              <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>Nothing is waiting for your approval</h2>
              <p style={{ margin: "0", fontSize: "17px" }}>When Cight is about to do something sensitive — like deleting, buying or sending your details — the request appears here. Try saying “delete the old items from my wishlist”.</p>
              <Link className="btn btn-primary" href="/dashboard" style={{ minHeight: "48px", fontSize: "15px" }}>Back to the assistant</Link>
            </section>
          )}
          {vals.isDone && (
            <>
              <section className="dialog" role="status" aria-live="assertive" style={{ width: "100%", maxWidth: "520px", background: "var(--elev)", border: "1px solid var(--border)", borderRadius: "18px", boxShadow: "0 24px 64px rgba(0,0,0,.24)", padding: "32px", display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
                <span style={{ width: "48px", height: "48px", borderRadius: "50%", display: "grid", placeItems: "center", background: vals.doneBg, color: vals.doneFg }}>
                  {vals.wasConfirmed && (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7"></path>
                      </svg>
                    </>
                  )}
                  {vals.wasCancelled && (
                    <>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18"></path>
                      </svg>
                    </>
                  )}
                </span>
                <h2 style={{ margin: "0", fontSize: "22px", fontWeight: "600" }}>{vals.doneTitle}</h2>
                <p style={{ margin: "0", fontSize: "17px" }}>{vals.doneText}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <Link className="btn btn-primary" href="/dashboard" style={{ minHeight: "48px", fontSize: "15px" }}>Back to the assistant</Link>
                  {" "}
                  {vals.canReset ? (
                    <button className="btn btn-ghost" type="button" onClick={vals.reset} style={{ minHeight: "48px", fontSize: "15px" }}>Show the request again</button>
                  ) : (
                    <Link className="btn btn-ghost" href={vals.detailsHref} style={{ minHeight: "48px", fontSize: "15px" }}>Task details</Link>
                  )}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </>
  );
}
