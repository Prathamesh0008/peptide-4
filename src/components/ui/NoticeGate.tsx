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
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-surface/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="bs-gate-title" onKeyDown={(e) => { if (e.key === "Escape") setGate("declined"); }}>
      <div className="glass-surface w-full max-w-md rounded-xl p-8 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-ink">
          {siteConfig.noticeGate.eyebrow}
        </p>
        <h2 id="bs-gate-title" className="mt-4 font-serif text-2xl font-bold text-charcoal">
          {status === "declined" ? siteConfig.noticeGate.declineHeading : siteConfig.noticeGate.title}
        </h2>
        <p className="mt-4 text-base text-muted">
          {status === "declined" ? siteConfig.noticeGate.declineBody : siteConfig.noticeGate.body}
        </p>
        {status === "declined" ? (
          <button type="button" onClick={() => setGate("open")} className="mt-6 w-full rounded-lg bg-cobalt px-6 py-4 text-base font-semibold text-white">
            Review prompt
          </button>
        ) : (
          <div className="mt-6 flex flex-col gap-2">
            <button ref={ref} type="button" onClick={() => setGate("accepted")} className="w-full rounded-lg bg-cobalt px-6 py-4 text-base font-semibold text-white hover:bg-cobalt-dark">
              {siteConfig.noticeGate.confirmLabel}
            </button>
            <button type="button" onClick={() => setGate("declined")} className="w-full rounded-lg border border-line bg-panel px-6 py-4 text-base font-medium text-charcoal hover:border-charcoal">
              {siteConfig.noticeGate.declineLabel}
            </button>
          </div>
        )}
        <p className="mt-4 text-xs text-muted">
          <Link href="/terms" onClick={() => setGate("accepted")} className="underline">Terms</Link> · <Link href="/privacy" onClick={() => setGate("accepted")} className="underline">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
