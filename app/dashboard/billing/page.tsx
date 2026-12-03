import { createClient } from "@/lib/supabase/server";
import { plans } from "@/lib/plans";
export const dynamic = "force-dynamic";
export default async function Billing({ searchParams }: { searchParams: { plan?: string } }) {
  const s = createClient(); const { data: { user } } = await s.auth.getUser();
  const { data: prof } = await s.from("profiles").select("plan").eq("id", user!.id).maybeSingle();
  const cur = prof?.plan || "free";
  return (<div className="max-w-4xl"><h1 className="text-4xl font-light tracking-tight">Billing</h1>
    <p className="mt-2 text-white/55">Current plan: <b className="text-white">{cur}</b>. After you pay, your plan is activated once the payment is verified (use the same email: {user!.email}).</p>
    <div className="mt-8 grid gap-4 md:grid-cols-3">{plans.map((p) => (
      <div key={p.id} className={`rounded-2xl bg-ink p-6 ring-1 ${searchParams.plan === p.id ? "ring-sage" : "ring-white/10"}`}><div className="text-lg">{p.name}</div><div className="mt-3 text-4xl font-light">${p.price}<span className="text-sm text-white/50">/mo</span></div><div className="mt-2 text-sm text-white/55">{p.resolutions}</div>
        {cur === p.id ? <div className="mt-6 rounded-full border border-sage py-3 text-center text-sage">Current plan</div> : <a href={p.link} target="_blank" rel="noopener" className="btn-sage mt-6 block py-3 text-center font-medium">Pay on Selar</a>}</div>))}</div></div>);
}
