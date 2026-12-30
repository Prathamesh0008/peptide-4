"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";

type GateState = "checking" | "open" | "accepted" | "declined";
const EVT = `${siteConfig.storagePrefix}_gate_evt`;
function sub(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(EVT, cb); };
}
function snap(): GateState {
  try {
    const v = window.localStorage.getItem(siteConfig.noticeGate.storageKey);
    return v === "accepted" ? "accepted" : v === "declined" ? "declined" : "open";
  } catch { return "open"; }
}

export function NoticeGate() {
  const status = useSyncExternalStore<GateState>(sub, snap, () => "checking");
  const ref = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { if (status === "open") ref.current?.focus(); }, [status]);
  if (status === "checking" || status === "accepted") return null;

  const setGate = (n: "accepted" | "declined" | "open") => {
    try {
      if (n === "open") window.localStorage.removeItem(siteConfig.noticeGate.storageKey);
      else window.localStorage.setItem(siteConfig.noticeGate.storageKey, n);
      if (n === "accepted") document.cookie = `${siteConfig.noticeGate.cookieName}=accepted; path=/; max-age=2592000; SameSite=Lax`;
      window.dispatchEvent(new Event(EVT));
    } catch { /* ignore */ }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/70 p-4 backdrop-blur-xs" role="dialog" aria-modal="true" aria-labelledby="bs-gate-title" onKeyDown={(e) => { if (e.key === "Escape") setGate("declined"); }}>
      <div className="w-full max-w-md rounded-md border border-line bg-white p-6 shadow-2xl">
        {status === "declined" ? (
          <>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-cobalt">BENCHSTOCK · 21+</p>
            <h2 id="bs-gate-title" className="mt-1 text-xl font-bold text-charcoal">{siteConfig.noticeGate.declineHeading}</h2>
            <p className="mt-2 text-sm text-muted">{siteConfig.noticeGate.declineBody}</p>
            <div className="mt-4 flex gap-3 text-xs font-medium text-cobalt underline">
              <Link href="/terms" onClick={() => setGate("accepted")}>Terms</Link>
              <Link href="/privacy" onClick={() => setGate("accepted")}>Privacy</Link>
            </div>
            <button type="button" onClick={() => setGate("open")} className="mt-5 w-full rounded bg-cobalt px-4 py-2.5 text-sm font-semibold text-white">Review prompt</button>
          </>
        ) : (
          <>
            <span className="inline-block rounded bg-amber-bg px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-ink">{siteConfig.noticeGate.eyebrow}</span>
            <h2 id="bs-gate-title" className="mt-3 text-xl font-bold text-charcoal">{siteConfig.noticeGate.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{siteConfig.noticeGate.body}</p>
            <div className="mt-5 flex flex-col gap-2">
              <button ref={ref} type="button" onClick={() => setGate("accepted")} className="w-full rounded bg-cobalt px-4 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-dark">{siteConfig.noticeGate.confirmLabel}</button>
              <button type="button" onClick={() => setGate("declined")} className="w-full rounded border border-line bg-surface px-4 py-2 text-sm font-medium text-charcoal hover:border-charcoal">{siteConfig.noticeGate.declineLabel}</button>
            </div>
            <p className="mt-4 text-[11px] text-muted">Scoped to Benchstock (port 3003) only.</p>
          </>
        )}
      </div>
    </div>
  );
}
