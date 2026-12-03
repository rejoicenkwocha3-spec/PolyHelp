"use client";
import { useState } from "react";
type M = { role: "user" | "ai"; text: string };
export default function Playground() {
  const [m, setM] = useState<M[]>([]); const [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const q = String(new FormData(form).get("q") || "").trim(); if (!q) return;
    form.reset(); setM((x) => [...x, { role: "user", text: q }]); setBusy(true);
    try { const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) }); const j = await r.json();
      setM((x) => [...x, { role: "ai", text: r.ok ? j.answer : `Error: ${j.error}` }]); }
    catch { setM((x) => [...x, { role: "ai", text: "Network error." }]); } finally { setBusy(false); }
  }
  return (<div className="max-w-2xl"><h1 className="text-4xl font-light tracking-tight">Playground</h1><p className="mt-2 text-white/55">Ask your agent a question. Each answered question counts as a resolution.</p>
    <div className="mt-8 min-h-64 space-y-3 rounded-2xl bg-ink p-5 ring-1 ring-white/10">{m.length === 0 && <p className="text-white/40">Try asking something your knowledge base covers.</p>}
      {m.map((x, i) => <div key={i} className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${x.role === "user" ? "ml-auto bg-white/10" : "bg-sage/90 text-ink"}`}>{x.text}</div>)}{busy && <p className="text-sm text-white/50">Thinking…</p>}</div>
    <form onSubmit={send} className="mt-4 flex gap-3"><input name="q" className="field" placeholder="Ask a question" required /><button disabled={busy} className="btn-sage px-6 disabled:opacity-60">Send</button></form></div>);
}
