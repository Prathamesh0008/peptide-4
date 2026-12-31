"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export function ResetPasswordClient() {
  const sp = useSearchParams();
  const initialToken = sp.get("token") ?? "";
  const [email, setEmail] = useState("");
  const [token, setToken] = useState(initialToken);
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function requestReset(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    setErr(null);
    try {
      const res = await fetch("/api/auth/reset-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) setErr(data.error || "Could not request reset.");
      else setMsg(data.message);
    } finally {
      setBusy(false);
    }
  }

  async function confirmReset(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    setErr(null);
    try {
      const res = await fetch("/api/auth/reset-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) setErr(data.error || "Could not reset password.");
      else setMsg(data.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 border border-line bg-panel p-6 sm:p-8">
      <h1 className="font-bold text-2xl font-semibold text-charcoal">
        Password reset (local outbox)
      </h1>
      {msg ? (
        <p role="status" className="border border-cobalt/30 bg-cobalt/20 p-4 text-base text-charcoal">
          {msg}
        </p>
      ) : null}
      {err ? (
        <p role="alert" className="border border-red-700/30 bg-red-950/60 p-4 text-base text-red-200">
          {err}
        </p>
      ) : null}

      {!initialToken ? (
        <form onSubmit={requestReset} className="space-y-4">
          <p className="text-xs text-muted">
            Generates a one-hour reset link saved locally inside <code className="font-mono">storage/outbox/</code>.
          </p>
          <label htmlFor="rst-email" className="block text-xs font-semibold">
            Account email
          </label>
          <input
            id="rst-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-line bg-surface px-4 py-2 text-base"
          />
          <button
            type="submit"
            disabled={busy}
            className="w-full bg-cobalt px-4 py-2 text-base font-semibold text-white"
          >
            {busy ? "Generating…" : "Send reset preview to outbox"}
          </button>
        </form>
      ) : null}

      <form onSubmit={confirmReset} className="space-y-4 border-t border-line pt-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal">
          Complete reset with token
        </h2>
        <div>
          <label htmlFor="rst-token" className="block text-xs font-semibold">
            Reset token
          </label>
          <input
            id="rst-token"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-1 w-full border border-line bg-surface px-4 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label htmlFor="rst-pass" className="block text-xs font-semibold">
            New password (min 8 chars)
          </label>
          <input
            id="rst-pass"
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="mt-1 w-full border border-line bg-surface px-4 py-2 text-base"
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="w-full border border-cobalt bg-surface px-4 py-2 text-base font-semibold text-charcoal hover:bg-cobalt hover:text-white"
        >
          Update password
        </button>
      </form>

      <Link href="/account/login" className="block text-center text-xs underline text-muted">
        Back to sign in
      </Link>
    </div>
  );
}
