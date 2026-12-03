"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function Settings() {
  const sb = createClient(); const [email, setEmail] = useState(""); const [name, setName] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  useEffect(() => { sb.auth.getUser().then(({ data }) => { setEmail(data.user?.email || ""); setName(data.user?.user_metadata?.full_name || ""); }); }, []); // eslint-disable-line
  async function save(e: React.FormEvent) { e.preventDefault(); setMsg(""); setErr("");
    const { data, error } = await sb.auth.updateUser({ data: { full_name: name } }); if (error) return setErr(error.message);
    await sb.from("profiles").update({ full_name: name }).eq("id", data.user.id); setMsg("Saved."); }
  return (<div className="max-w-md"><h1 className="text-4xl font-light tracking-tight">Settings</h1>
    <form onSubmit={save} className="mt-8 space-y-4"><input className="field opacity-60" value={email} disabled /><input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
      {err && <p className="text-sm text-red-300">{err}</p>}{msg && <p className="text-sm text-sage">{msg}</p>}<button className="btn-sage px-6 py-3">Save</button></form></div>);
}
