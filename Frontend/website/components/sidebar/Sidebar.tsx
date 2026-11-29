'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import { useDC } from '@/lib/dc';
import Logic from './logic';
import './sidebar.css';

/* eslint-disable @typescript-eslint/no-explicit-any */
export default function Sidebar(props: Record<string, any>) {
  const vals: any = useDC(Logic, props);
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className={`sb ${open ? 'is-open' : ''}`} data-theme={vals.theme} aria-label="Main" style={{ width: "100%", minHeight: "100vh", borderRight: "1px solid var(--border)", padding: "20px 14px", display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="sb-top">
        <Link href="/" aria-label="CIGHT-BROWSER home" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="var(--accent)"></rect>
            <path d="M9 13v6M13 10v12M17 8v16M21 11v10M25 14v4" stroke="var(--accent-ink)" strokeWidth="2.2" strokeLinecap="round"></path>
          </svg>
          {" "}
          <span style={{ fontWeight: "700", fontSize: "16px", letterSpacing: "-0.01em" }}>CIGHT-BROWSER</span>
        </Link>
        <button className="sb-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="sb-menu" onClick={() => setOpen(!open)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18"></path> : <path d="M4 7h16M4 12h16M4 17h16"></path>}
          </svg>
        </button>
        </div>
        <div id="sb-menu" className="sb-menu">
        {" "}
        <Link className="new-btn" href="/dashboard?new=1" onClick={(e) => { vals.newTask(e); setOpen(false); }}>{" "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"> <path d="M12 5v14M5 12h14"></path> </svg>New task{" "}</Link>
        <ul className="side-list" style={{ margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
          <li>
            <Link className={`nav-item ${vals.cls.assistant}`} href="/dashboard" aria-current={vals.cur.assistant}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"> <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"></path> </svg>Assistant</Link>
          </li>
          <li>
            <Link className={`nav-item ${vals.cls.sessions}`} href="/sessions" aria-current={vals.cur.sessions}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <rect x="3" y="4" width="18" height="16" rx="2"></rect> <path d="M3 9h18M7 6.5h.01M10 6.5h.01"></path> </svg>Sessions</Link>
          </li>
          <li>
            <Link className={`nav-item ${vals.cls.history}`} href="/history" aria-current={vals.cur.history}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <circle cx="12" cy="12" r="9"></circle> <path d="M12 7v5l3 2"></path> </svg>Task history</Link>
          </li>
          <li>
            <Link className={`nav-item ${vals.cls.describe}`} href="/describe" aria-current={vals.cur.describe}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"> <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path> <circle cx="12" cy="12" r="3"></circle> </svg>Describe page</Link>
          </li>
          <li>
            <Link className={`nav-item ${vals.cls.settings}`} href="/settings" aria-current={vals.cur.settings}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"> <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"></path> <circle cx="15" cy="6" r="2"></circle> <circle cx="9" cy="12" r="2"></circle> <circle cx="17" cy="18" r="2"></circle> </svg>Settings</Link>
          </li>
        </ul>
        <div className="side-foot" style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "16px" }}>
          <Link href={vals.statusHref} style={{ padding: "14px", borderRadius: "10px", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13px" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "600" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--ok)" }}></span>Connected</span>
            {" "}
            <span role="status" style={{ color: "var(--muted)" }}>{vals.statusText}</span>
          </Link>
          <Link href="/settings" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "6px 8px", borderRadius: "10px" }}>
            <span aria-hidden="true" style={{ width: "36px", height: "36px", borderRadius: "50%", background: "var(--bg2)", border: "1px solid var(--border)", display: "grid", placeItems: "center", fontWeight: "600", fontSize: "14px" }}>{vals.userInitials}</span>
            {" "}
            <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3", minWidth: "0" }}>
              <span style={{ fontWeight: "600", fontSize: "14px" }}>{vals.userName}</span>
              <span style={{ fontSize: "13px", color: "var(--muted)" }}>Account settings</span>
            </span>
          </Link>
        </div>
        </div>
      </nav>
    </>
  );
}
