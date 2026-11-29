'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function SettingsView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-settings" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-settings" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"settings"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px clamp(16px, 4vw, 56px) 72px" }}>
          <div style={{ maxWidth: "1080px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
            <header style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h1 style={{ margin: "0", fontSize: "32px", lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "600" }}>Settings</h1>
              <p style={{ margin: "0", color: "var(--muted)" }}>Changes are saved as you make them. You can also say things like “make the voice slower” or “switch to dark mode”.</p>
              <p role="status" aria-live="polite" style={{ margin: "0", fontSize: "14px", color: "var(--ok)", minHeight: "22px" }}>{vals.saved}</p>
            </header>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "flex-start" }}>
              <nav className="subnav" aria-label="Settings sections" style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "2px" }}>
                <a href="#appearance">Appearance</a>
                {" "}
                <a href="#voice">Voice input</a>
                {" "}
                <a href="#speech">Speech feedback</a>
                {" "}
                <a href="#a11y">Accessibility</a>
                {" "}
                <a href="#account">Account</a>
              </nav>
              <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "44px" }}>
                <section id="appearance" aria-labelledby="ap-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 id="ap-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Appearance</h2>
                  <div className="group">
                    <div className="row row-stack" style={{ flexDirection: "column", alignItems: "stretch" }}>
                      <div className="row-text">
                        <span className="t" id="theme-label">Theme</span>
                        <span className="d">System follows your device’s light or dark setting.</span>
                      </div>
                      <div role="radiogroup" aria-labelledby="theme-label" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                        <button className="theme-opt" type="button" role="radio" aria-checked={vals.th.light} onClick={vals.pickLight}>
                          <span aria-hidden="true" style={{ display: "flex", height: "72px", borderRadius: "8px", overflow: "hidden", border: "1px solid #E7E5E4", background: "#FAFAF9" }}>
                            <span style={{ width: "28%", background: "#FFFFFF", borderRight: "1px solid #E7E5E4" }}></span>
                            <span style={{ flex: "1", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                              <span style={{ height: "8px", width: "60%", borderRadius: "3px", background: "#252525" }}></span>
                              <span style={{ height: "6px", width: "80%", borderRadius: "3px", background: "#D6D3D1" }}></span>
                              <span style={{ marginTop: "auto", width: "22px", height: "22px", borderRadius: "50%", background: "#F97316" }}></span>
                            </span>
                          </span>
                          {" "}
                          <span style={{ fontWeight: "600" }}>Light</span>
                        </button>
                        {" "}
                        <button className="theme-opt" type="button" role="radio" aria-checked={vals.th.dark} onClick={vals.pickDark}>
                          <span aria-hidden="true" style={{ display: "flex", height: "72px", borderRadius: "8px", overflow: "hidden", border: "1px solid #404040", background: "#171717" }}>
                            <span style={{ width: "28%", background: "#202020", borderRight: "1px solid #404040" }}></span>
                            <span style={{ flex: "1", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                              <span style={{ height: "8px", width: "60%", borderRadius: "3px", background: "#FAFAF9" }}></span>
                              <span style={{ height: "6px", width: "80%", borderRadius: "3px", background: "#525252" }}></span>
                              <span style={{ marginTop: "auto", width: "22px", height: "22px", borderRadius: "50%", background: "#FB923C" }}></span>
                            </span>
                          </span>
                          {" "}
                          <span style={{ fontWeight: "600" }}>Dark</span>
                        </button>
                        {" "}
                        <button className="theme-opt" type="button" role="radio" aria-checked={vals.th.system} onClick={vals.pickSystem}>
                          <span aria-hidden="true" style={{ display: "flex", height: "72px", borderRadius: "8px", overflow: "hidden", border: "1px solid #A3A3A3" }}>
                            <span style={{ flex: "1", background: "#FAFAF9", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                              <span style={{ height: "8px", width: "70%", borderRadius: "3px", background: "#252525" }}></span>
                              <span style={{ marginTop: "auto", width: "22px", height: "22px", borderRadius: "50%", background: "#F97316" }}></span>
                            </span>
                            <span style={{ flex: "1", background: "#171717", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                              <span style={{ height: "8px", width: "70%", borderRadius: "3px", background: "#FAFAF9" }}></span>
                              <span style={{ marginTop: "auto", width: "22px", height: "22px", borderRadius: "50%", background: "#FB923C" }}></span>
                            </span>
                          </span>
                          {" "}
                          <span style={{ fontWeight: "600" }}>System</span>
                        </button>
                      </div>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t" id="size-label">Text size</span>
                        <span className="d">Applies to the whole app, including the transcript.</span>
                      </div>
                      <div className="seg" role="radiogroup" aria-labelledby="size-label">
                        {(vals.sizes || []).map((z: any, _i0: number) => (
                          <Fragment key={_i0}>
                            <button type="button" role="radio" aria-checked={z.on} onClick={z.pick}>{z.label}</button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    {(vals.appearanceToggles || []).map((t: any, _i0: number) => (
                      <Fragment key={_i0}>
                        <div className="row">
                          <div className="row-text">
                            <span className="t" id={t.id}>{t.label}</span>
                            <span className="d">{t.desc}</span>
                          </div>
                          <button className="switch" type="button" role="switch" aria-checked={t.on} aria-labelledby={t.id} onClick={t.toggle}></button>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </section>
                <section id="voice" aria-labelledby="vo-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 id="vo-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Voice input</h2>
                  <div className="group">
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="mic-device">Microphone</label>
                        <span className="d">Your browser will ask for permission the first time.</span>
                      </div>
                      <select id="mic-device" className="field" value={vals.mic} onChange={vals.onMic}>
                        <option>Default microphone</option>
                        <option>Headset microphone</option>
                        <option>Built-in microphone</option>
                      </select>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t">Test your microphone</span>
                        <span className="d">{vals.micTestText}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                        <div className={`meter ${vals.meterClass}`} aria-hidden="true">
                          <i style={{ height: "6px" }}></i>
                          <i style={{ height: "9px" }}></i>
                          <i style={{ height: "12px" }}></i>
                          <i style={{ height: "15px" }}></i>
                          <i style={{ height: "18px" }}></i>
                          <i style={{ height: "20px" }}></i>
                          <i style={{ height: "22px" }}></i>
                          <i style={{ height: "22px" }}></i>
                        </div>
                        <button className="btn btn-ghost" type="button" onClick={vals.toggleMicTest} aria-pressed={vals.micTestPressed}>{vals.micTestBtn}</button>
                      </div>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="lang">Recognition language</label>
                        <span className="d">The language you speak commands in.</span>
                      </div>
                      <select id="lang" className="field" value={vals.lang} onChange={vals.onLang}>
                        <option>English (Pakistan)</option>
                        <option>English (United Kingdom)</option>
                        <option>English (United States)</option>
                      </select>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t" id="listen-label">When to send what I say</span>
                        <span className="d">Choose how Cight knows you have finished speaking.</span>
                      </div>
                      <div className="seg" role="radiogroup" aria-labelledby="listen-label">
                        {(vals.listenModes || []).map((m: any, _i0: number) => (
                          <Fragment key={_i0}>
                            <button type="button" role="radio" aria-checked={m.on} onClick={m.pick}>{m.label}</button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    {(vals.voiceToggles || []).map((t: any, _i0: number) => (
                      <Fragment key={_i0}>
                        <div className="row">
                          <div className="row-text">
                            <span className="t" id={t.id}>{t.label}</span>
                            <span className="d">{t.desc}</span>
                          </div>
                          <button className="switch" type="button" role="switch" aria-checked={t.on} aria-labelledby={t.id} onClick={t.toggle}></button>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </section>
                <section id="speech" aria-labelledby="sp-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 id="sp-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Speech feedback</h2>
                  <div className="group">
                    {(vals.speechToggles || []).map((t: any, _i0: number) => (
                      <Fragment key={_i0}>
                        <div className="row">
                          <div className="row-text">
                            <span className="t" id={t.id}>{t.label}</span>
                            <span className="d">{t.desc}</span>
                          </div>
                          <button className="switch" type="button" role="switch" aria-checked={t.on} aria-labelledby={t.id} onClick={t.toggle}></button>
                        </div>
                      </Fragment>
                    ))}
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="voice-pick">Voice</label>
                        <span className="d">Voices come from your browser and operating system.</span>
                      </div>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        <select id="voice-pick" className="field" value={vals.voiceName} onChange={vals.onVoice}>
                          <option>System default</option>
                          <option>Natural voice 1</option>
                          <option>Natural voice 2</option>
                        </select>
                        <button className="btn btn-ghost" type="button" onClick={vals.previewVoice}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M11 5L6 9H3v6h3l5 4V5z"></path> <path d="M15.5 8.5a5 5 0 0 1 0 7"></path> </svg>Preview</button>
                      </div>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="rate">Speaking speed</label>
                        <span className="d">Currently {vals.rateText}</span>
                      </div>
                      <input id="rate" type="range" min="0.6" max="2" step="0.1" value={vals.rate} onChange={vals.setRate} aria-valuetext={vals.rateText} />
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t" id="detail-label">How much detail</span>
                        <span className="d">Brief gives the result. Detailed also explains each step.</span>
                      </div>
                      <div className="seg" role="radiogroup" aria-labelledby="detail-label">
                        {(vals.details || []).map((d: any, _i0: number) => (
                          <Fragment key={_i0}>
                            <button type="button" role="radio" aria-checked={d.on} onClick={d.pick}>{d.label}</button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
                <section id="a11y" aria-labelledby="ac-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 id="ac-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Accessibility</h2>
                  <div className="group">
                    {(vals.a11yToggles || []).map((t: any, _i0: number) => (
                      <Fragment key={_i0}>
                        <div className="row">
                          <div className="row-text">
                            <span className="t" id={t.id}>{t.label}</span>
                            <span className="d">{t.desc}</span>
                          </div>
                          <button className="switch" type="button" role="switch" aria-checked={t.on} aria-labelledby={t.id} onClick={t.toggle}></button>
                        </div>
                      </Fragment>
                    ))}
                    <div className="row" style={{ alignItems: "flex-start" }}>
                      <div className="row-text">
                        <span className="t">Keyboard shortcuts</span>
                        <span className="d">Shortcuts work on every page.</span>
                      </div>
                      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "auto auto", gap: "10px 16px", alignItems: "center", fontSize: "14px" }}>
                        <dt>
                          <span className="kbd">Space</span>
                        </dt>
                        <dd style={{ margin: "0" }}>Start or stop listening</dd>
                        <dt>
                          <span className="kbd">Esc</span>
                        </dt>
                        <dd style={{ margin: "0" }}>Stop the current task</dd>
                        <dt><span className="kbd">Alt</span> + <span className="kbd">D</span></dt>
                        <dd style={{ margin: "0" }}>Describe this page</dd>
                        <dt><span className="kbd">Alt</span> + <span className="kbd">R</span></dt>
                        <dd style={{ margin: "0" }}>Repeat the last update</dd>
                      </dl>
                    </div>
                  </div>
                </section>
                <section id="account" aria-labelledby="acct-title" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h2 id="acct-title" style={{ margin: "0", fontSize: "20px", fontWeight: "600" }}>Account</h2>
                  <div className="group">
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="acct-name">Name</label>
                      </div>
                      <input id="acct-name" className="field" type="text" value={vals.userName} onChange={vals.onName} onBlur={vals.saveName} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} style={{ flex: "0 1 320px" }} />
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <label className="t" htmlFor="acct-email">Email</label>
                        <span className="d">Used for sign-in and password recovery.</span>
                      </div>
                      <input id="acct-email" className="field" type="email" value={vals.userEmail} onChange={vals.onEmail} onBlur={vals.saveEmail} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} style={{ flex: "0 1 320px" }} />
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t">Saved sign-ins</span>
                        <span className="d">{vals.sitesText}</span>
                      </div>
                      <button className="btn btn-ghost" type="button" onClick={vals.manageSignIns}>Manage</button>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t">Browser profiles</span>
                        <span className="d">{vals.profilesText}</span>
                      </div>
                      <Link className="btn btn-ghost" href="/sessions">View sessions</Link>
                    </div>
                    <div className="row">
                      <div className="row-text">
                        <span className="t">Delete account</span>
                        <span className="d">Removes your sessions, history and saved sign-ins. You will be asked to confirm.</span>
                      </div>
                      <button className="btn btn-danger" type="button" onClick={vals.deleteAccount}>Delete account…</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <button className="btn btn-ghost" type="button" onClick={vals.signOut}>Sign out</button>
                    <button className="btn btn-ghost" type="button" onClick={vals.resetDemo}>Reset demo data</button>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
        {vals.saved && <div className="app-toast" aria-hidden="true">{vals.saved}</div>}
      </div>
    </>
  );
}
