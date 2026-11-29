'use client';

import { Fragment } from 'react';
import { useDC, useRequireUser } from '@/lib/dc';
import Sidebar from '@/components/sidebar/Sidebar';
import Logic from './logic';
import './view.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function DescribeView(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const ready = useRequireUser();
  if (!ready) return <div className="cb-describe" data-theme={vals.theme} style={{ minHeight: "100vh" }}></div>;
  return (
    <>
      <div className="cb-describe" data-theme={vals.theme} style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 248px", display: "flex" }}>
          <Sidebar active={"describe"} theme={vals.theme} />
        </div>
        <main style={{ flex: "999 1 560px", minWidth: "0", padding: "32px clamp(16px, 4vw, 56px) 64px" }}>
          <div style={{ maxWidth: "1180px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
            <header style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
                <span style={{ fontSize: "14px", color: "var(--muted)" }}>Describe page · perception mode</span>
                <h1 style={{ margin: "0", fontSize: "30px", lineHeight: "1.2", letterSpacing: "-0.025em", fontWeight: "600" }}>Monsoon in the City — Visual Gallery</h1>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", alignItems: "center", fontSize: "14px", color: "var(--muted)" }}>
                  <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="5" y="11" width="14" height="10" rx="2"></rect> <path d="M8 11V7a4 4 0 0 1 8 0v4"></path> </svg>gallery.cight.local/exhibitions/monsoon</span>
                  {" "}
                  <span>Captured 10:51 from a screenshot and the page structure</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button className="btn btn-ghost" type="button"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"></path> </svg>Describe again</button>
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
            </header>
            <section id="overview" className={vals.playClass} aria-labelledby="sum-title" style={{ padding: "28px", borderRadius: "16px", background: "var(--tint)", border: "1px solid var(--tint-line)", display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
              <button className="play" type="button" onClick={vals.togglePlay} aria-label={vals.playLabel}>
                {vals.isPlaying && (
                  <>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                      <path d="M9 5v14M15 5v14"></path>
                    </svg>
                  </>
                )}
                {vals.isPaused && (
                  <>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5z"></path>
                    </svg>
                  </>
                )}
              </button>
              <div style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
                  <h2 id="sum-title" style={{ margin: "0", fontSize: "15px", fontWeight: "600", color: "var(--accent-text)" }}>Spoken summary</h2>
                  <span role="status" aria-live="polite" style={{ fontSize: "14px", color: "var(--muted)" }}>{vals.playStatus}</span>
                  <div className="wave" aria-hidden="true">
                    <i style={{ height: "10px" }}></i>
                    <i style={{ height: "20px" }}></i>
                    <i style={{ height: "28px" }}></i>
                    <i style={{ height: "16px" }}></i>
                    <i style={{ height: "24px" }}></i>
                    <i style={{ height: "12px" }}></i>
                    <i style={{ height: "22px" }}></i>
                  </div>
                </div>
                <p style={{ margin: "0", fontSize: "20px", lineHeight: "1.55", textWrap: "pretty" }}>This is an exhibition page called <strong>Monsoon in the City</strong>. A wide photo of a flooded street at dusk fills the top. Below it are two more photographs, a bar chart of monthly rainfall, and a <strong>Buy tickets</strong> button. A cookie notice is covering the bottom of the page.</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", fontSize: "14px" }}>
                  <label htmlFor="rate" style={{ color: "var(--muted)" }}>Reading speed</label>
                  {" "}
                  <select id="rate" className="field" style={{ minHeight: "40px", padding: "0 12px", fontSize: "14px" }} value={vals.speed} onChange={vals.onSpeed}>
                    <option>Slower</option>
                    <option>Normal</option>
                    <option>Faster</option>
                  </select>
                  {" "}
                  <span style={{ color: "var(--muted)" }}>· Say “next” to move to the next item, or “read the chart”.</span>
                </div>
              </div>
            </section>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
              <nav className="toc" aria-label="Page description sections" style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "2px", padding: "8px", border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)" }}>
                <span style={{ padding: "8px 12px", fontSize: "13px", fontWeight: "600", color: "var(--muted)" }}>On this page</span>
                {" "}
                <a href="#overview">Summary</a>
                {" "}
                <a href="#images">Images<span className="n">3</span></a>
                {" "}
                <a href="#chart">Chart<span className="n">1</span></a>
                {" "}
                <a href="#elements">Banner &amp; key elements<span className="n">3</span></a>
                {" "}
                <a href="#unsure">Not sure about<span className="n">1</span></a>
              </nav>
              <div style={{ flex: "999 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px" }}>
                <section id="images" aria-labelledby="img-title">
                  <h2 id="img-title" style={{ margin: "0 0 4px", display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: "600" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <rect x="3" y="4" width="18" height="16" rx="2"></rect> <circle cx="9" cy="10" r="2"></circle> <path d="M21 16l-5-5-9 9"></path> </svg>Images</h2>
                  <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
                    <li className="item">
                      <span className="num" aria-hidden="true">1</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}><span className="sr-only">Image 1:{" "}</span>Banner photo</h3>
                        <p style={{ margin: "0" }}>A narrow street flooded to ankle height at dusk. A man on a bicycle rides through the water, and shop signs glow orange in the reflections.</p>
                      </div>
                    </li>
                    <li className="item">
                      <span className="num" aria-hidden="true">2</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}><span className="sr-only">Image 2:{" "}</span>Children in the rain</h3>
                        <p style={{ margin: "0" }}>Three children jumping into a large puddle beside a parked rickshaw, in bright midday light. Caption: “First rain, July.”</p>
                      </div>
                    </li>
                    <li className="item">
                      <span className="num" aria-hidden="true">3</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}><span className="sr-only">Image 3:{" "}</span>Window close-up</h3>
                        <p style={{ margin: "0" }}>Raindrops on a window with blurred city lights behind. There is no caption.</p>
                      </div>
                    </li>
                  </ol>
                </section>
                <section id="chart" aria-labelledby="chart-title">
                  <h2 id="chart-title" style={{ margin: "0 0 16px", display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: "600" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"> <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"></path> </svg>Chart</h2>
                  <div style={{ display: "flex", gap: "20px", padding: "20px", border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)" }}>
                    <span className="num" aria-hidden="true">4</span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
                      <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Bar chart: average monthly rainfall, in millimetres</h3>
                      <p style={{ margin: "0" }}>Twelve bars, one per month. July is the tallest, labelled about 200. August is next at about 160. From November to February every bar is below 25.</p>
                      <p style={{ margin: "0", fontSize: "14px", color: "var(--muted)" }}>Read from the chart's labels. The page does not give exact values for every month.</p>
                    </div>
                  </div>
                </section>
                <section id="elements" aria-labelledby="el-title">
                  <h2 id="el-title" style={{ margin: "0 0 4px", display: "flex", alignItems: "center", gap: "10px", fontSize: "20px", fontWeight: "600" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-text)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M5 21V4h11l-2 4 2 4H5"></path> </svg>Banner &amp; key elements</h2>
                  <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
                    <li className="item">
                      <span className="num" aria-hidden="true">5</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Top banner text</h3>
                        <p style={{ margin: "0" }}>“Monsoon in the City — open until 30 November.”</p>
                      </div>
                    </li>
                    <li className="item">
                      <span className="num" aria-hidden="true">6</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Buy tickets button</h3>
                        <p style={{ margin: "0" }}>An orange button under the chart. Buying tickets would need your approval before anything is paid.</p>
                      </div>
                    </li>
                    <li className="item">
                      <span className="num" aria-hidden="true">7</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <h3 style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Cookie notice</h3>
                        <p style={{ margin: "0" }}>A bar along the bottom asks you to accept cookies, with Accept and Settings buttons. It covers part of the page.</p>
                      </div>
                    </li>
                  </ul>
                </section>
                <section id="unsure" aria-labelledby="unsure-title" style={{ padding: "20px 24px", borderRadius: "14px", background: "var(--warn-bg)", display: "flex", gap: "18px" }}>
                  <span className="num num-q" aria-hidden="true">?</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <h2 id="unsure-title" style={{ margin: "0", fontSize: "17px", fontWeight: "600" }}>Not sure about one image</h2>
                    <p style={{ margin: "0" }}>There is a small image with text over it near the footer. The text is too small to read reliably, so I won't guess what it says. Say “zoom in on the footer image” and I'll try again.</p>
                  </div>
                </section>
                <section aria-labelledby="ask-title" style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "8px", borderTop: "1px solid var(--border)" }}>
                  <h2 id="ask-title" style={{ margin: "16px 0 0", fontSize: "17px", fontWeight: "600" }}>Ask about this page</h2>
                  <form style={{ display: "flex", flexWrap: "wrap", gap: "10px" }} onSubmit={vals.submitQuestion}>
                    <label htmlFor="ask" className="sr-only">Ask a question about this page</label>
                    {" "}
                    <input id="ask" className="field" type="text" placeholder="For example: what time does the gallery close?" value={vals.question} onChange={vals.onQuestion} style={{ flex: "1 1 300px" }} />
                    {" "}
                    <button className="btn btn-ghost" type="submit">Ask</button>
                    <button className="btn btn-primary" type="button" onClick={vals.askByVoice} aria-pressed={vals.askVoicePressed}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"> <rect x="9" y="3" width="6" height="11" rx="3"></rect> <path d="M5 11a7 7 0 0 0 14 0M12 18v3"></path> </svg>{vals.askVoiceLabel}</button>
                  </form>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <button className="suggest" type="button" onClick={vals.suggest("Read the chart again")}>Read the chart again</button>
                    {" "}
                    <button className="suggest" type="button" onClick={vals.suggest("Describe image 2 in more detail")}>Describe image 2 in more detail</button>
                    {" "}
                    <button className="suggest" type="button" onClick={vals.suggest("Close the cookie notice")}>Close the cookie notice</button>
                  </div>
                  {vals.hasQa && (
                    <ol aria-live="polite" style={{ margin: "8px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                      {vals.qa.map((x: any) => (
                        <li key={x.id} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "16px 18px", border: "1px solid var(--border)", borderRadius: "14px", background: "var(--card)" }}>
                          <span style={{ fontSize: "14px", color: "var(--muted)" }}>You asked · {x.at}</span>
                          <strong style={{ fontWeight: "600" }}>{x.q}</strong>
                          <p style={{ margin: "0" }}>{x.a}</p>
                          <button className="suggest" type="button" onClick={x.again} style={{ alignSelf: "flex-start" }}>Hear it again</button>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              </div>
              <figure style={{ flex: "1 1 300px", minWidth: "0", margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div role="img" aria-label="Screenshot of the page with numbered markers matching the descriptions" style={{ position: "relative", border: "1px solid var(--border)", borderRadius: "14px", overflow: "hidden", background: "var(--card)" }}>
                  <div style={{ height: "26px", background: "var(--bg2)", borderBottom: "1px solid var(--border)" }}></div>
                  <div style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ position: "relative", height: "96px", borderRadius: "8px", background: "linear-gradient(180deg, var(--border-strong), var(--bg2))" }}>
                      <span className="pin" style={{ left: "8px", top: "8px" }}>1</span>
                      <span className="pin" style={{ right: "8px", top: "8px" }}>5</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}>
                      <div style={{ position: "relative", height: "54px", borderRadius: "6px", background: "var(--bg2)" }}>
                        <span className="pin" style={{ left: "4px", top: "4px" }}>2</span>
                      </div>
                      <div style={{ position: "relative", height: "54px", borderRadius: "6px", background: "var(--bg2)" }}>
                        <span className="pin" style={{ left: "4px", top: "4px" }}>3</span>
                      </div>
                      <div style={{ height: "54px", borderRadius: "6px", background: "var(--bg2)" }}></div>
                    </div>
                    <div style={{ position: "relative", height: "84px", borderRadius: "6px", border: "1px solid var(--border)", display: "flex", alignItems: "flex-end", gap: "4px", padding: "8px 8px 8px 36px" }}>
                      <span className="pin" style={{ left: "6px", top: "6px" }}>4</span>
                      {" "}
                      <i style={{ flex: "1", height: "10%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "12%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "20%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "45%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "100%", background: "var(--accent)" }}></i>
                      <i style={{ flex: "1", height: "80%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "40%", background: "var(--border-strong)" }}></i>
                      <i style={{ flex: "1", height: "12%", background: "var(--border-strong)" }}></i>
                    </div>
                    <div style={{ position: "relative", height: "34px", width: "50%", borderRadius: "6px", background: "var(--accent)" }}>
                      <span className="pin" style={{ right: "-10px", top: "5px" }}>6</span>
                    </div>
                    <div style={{ position: "relative", height: "22px", width: "30%", borderRadius: "4px", background: "var(--bg2)" }}>
                      <span className="pin pin-q" style={{ right: "-10px", top: "-1px" }}>?</span>
                    </div>
                  </div>
                  <div style={{ position: "relative", padding: "10px 12px", borderTop: "1px solid var(--border)", background: "var(--bg2)", fontSize: "12px", color: "var(--muted)" }}>Cookie notice<span className="pin" style={{ right: "10px", top: "6px" }}>7</span></div>
                </div>
                <figcaption style={{ fontSize: "13px", color: "var(--muted)" }}>Numbers match the descriptions on the left.</figcaption>
              </figure>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
