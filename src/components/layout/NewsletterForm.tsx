"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg: string }>({ kind: "idle", msg: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ kind: "busy", msg: "" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          name: "Catalogue Subscriber",
          email,
          message: "Newsletter digest signup",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) setStatus({ kind: "err", msg: data.error || "Could not save subscription." });
      else {
        setEmail("");
        setStatus({ kind: "ok", msg: "Subscribed to catalogue updates (preview workspace)." });
      }
    } catch {
      setStatus({ kind: "err", msg: "Network error — please try again." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        aria-label="Newsletter email address"
        className="w-full rounded-md border border-line bg-panel px-4 py-2 text-base text-charcoal placeholder:text-muted focus:border-cobalt focus:outline-none"
      />
      <button
        type="submit"
        disabled={status.kind === "busy"}
        className="w-full rounded-md bg-cobalt px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt-dark disabled:opacity-60"
      >
        {status.kind === "busy" ? "Saving…" : "Subscribe"}
      </button>
      {status.msg ? (
        <p role="status" className={`text-xs ${status.kind === "err" ? "text-red-300" : "text-emerald-300"}`}>
          {status.msg}
        </p>
      ) : null}
    </form>
  );
}
