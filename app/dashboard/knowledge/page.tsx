"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
type A = { id: string; title: string; body: string };
export default function Knowledge() {
  const sb = createClient();
  const [list, setList] = useState<A[]>([]); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [loading, setLoading] = useState(true);
  async function load() { const { data, error } = await sb.from("knowledge_articles").select("id,title,body").order("created_at", { ascending: false }); if (error) setErr(error.message); else setList(data as A[]); setLoading(false); }
  useEffect(() => { load(); }, []); // eslint-disable-line
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); setBusy(true); setErr("");
    const { error } = await sb.from("knowledge_articles").insert({ title: String(f.get("title")), body: String(f.get("body")) });
    setBusy(false); if (error) return setErr(error.message); form.reset(); load();
  }
  async function del(id: string) { const { error } = await sb.from("knowledge_articles").delete().eq("id", id); if (error) setErr(error.message); else load(); }
  return (<div className="max-w-3xl"><h1 className="text-4xl font-light tracking-tight">Knowledge base</h1>
    <p className="mt-2 text-white/55">Your agent answers from these articles.</p>
    <form onSubmit={add} className="mt-8 space-y-3 rounded-2xl bg-ink p-6 ring-1 ring-white/10"><input name="title" className="field" placeholder="Title" required /><textarea name="body" className="field min-h-32" placeholder="Article content" required /><button disabled={busy} className="btn-sage px-6 py-3 disabled:opacity-60">{busy ? "Saving…" : "Add article"}</button></form>
    {err && <p role="alert" className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
    <div className="mt-8 space-y-3">{loading ? <p className="text-white/50">Loading…</p> : list.length === 0 ? <p className="text-white/50">No articles yet.</p> : list.map((a) => <div key={a.id} className="rounded-2xl bg-ink p-5 ring-1 ring-white/10"><div className="flex justify-between gap-4"><h3 className="text-lg">{a.title}</h3><button onClick={() => del(a.id)} className="text-sm text-white/50 hover:text-red-300">Delete</button></div><p className="mt-2 whitespace-pre-wrap text-sm text-white/60">{a.body}</p></div>)}</div></div>);
}
