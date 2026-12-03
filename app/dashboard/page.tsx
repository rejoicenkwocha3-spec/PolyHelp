import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { limits } from "@/lib/plans";
export const dynamic = "force-dynamic";
export default async function Overview() {
  const s = createClient(); const { data: { user } } = await s.auth.getUser();
  const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0);
  const [prof, arts, convs, used] = await Promise.all([
    s.from("profiles").select("plan,full_name").eq("id", user!.id).maybeSingle(),
    s.from("knowledge_articles").select("id", { count: "exact", head: true }),
    s.from("conversations").select("id,resolved", { count: "exact" }),
    s.from("conversations").select("id", { count: "exact", head: true }).eq("resolved", true).gte("created_at", start.toISOString()),
  ]);
  const setup = !!(prof.error || arts.error);
  const plan = prof.data?.plan || "free"; const lim = limits[plan];
  const name = prof.data?.full_name || user!.user_metadata?.full_name || user!.email;
  const resolved = convs.data?.filter((c) => c.resolved).length ?? 0; const total = convs.count ?? 0;
  const cards = [["Plan", plan[0].toUpperCase() + plan.slice(1)], ["Knowledge articles", arts.count ?? 0], ["Conversations", total], ["Resolution rate", total ? Math.round((resolved / total) * 100) + "%" : "–"]];
  return (<div>
    <h1 className="text-4xl font-light tracking-tight">Welcome, {name}</h1>
    {setup && <p className="mt-6 rounded-2xl bg-clay/15 p-4 text-sm text-clay">Database tables are not set up yet. Run <code>supabase/migrations/001_init.sql</code> in the Supabase SQL editor to enable knowledge, conversations and billing.</p>}
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([k, v]) => <div key={k as string} className="rounded-2xl bg-ink p-6 ring-1 ring-white/10"><div className="text-sm text-white/50">{k}</div><div className="mt-3 text-4xl font-light">{v}</div></div>)}</div>
    <div className="mt-6 rounded-2xl bg-ink p-6 ring-1 ring-white/10"><div className="flex justify-between text-sm"><span>Resolutions this month</span><span>{used.count ?? 0} / {lim.toLocaleString()}</span></div>
      <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-sage" style={{ width: `${Math.min(100, ((used.count ?? 0) / lim) * 100)}%` }} /></div></div>
    <div className="mt-8 flex gap-3"><Link href="/dashboard/knowledge" className="btn-sage px-6 py-3">Add knowledge</Link><Link href="/dashboard/playground" className="btn-ghost px-6 py-3">Test your agent</Link></div>
  </div>);
}
