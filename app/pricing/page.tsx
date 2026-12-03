import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { plans } from "@/lib/plans";
export const metadata = { title: "Pricing — PolyHelp" };
const faqs = [["What counts as a resolution?", "A conversation your AI agent fully resolves without a human stepping in."], ["Can I change plans?", "Yes. Upgrade any time from your billing page."], ["How is payment confirmed?", "After you pay, your plan is activated once the payment is verified by our team or payment webhook, not by the redirect alone."]];
export default function Pricing() {
  return (
    <main className="bg-ink"><Nav />
      <section className="grid-bg px-6 pb-24 pt-44 text-center">
        <h1 className="h-display mx-auto max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)]">Pricing that scales with your resolutions</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">Start free with 50 resolutions a month. Upgrade when your agent is ready for more.</p>
        <div className="mx-auto mt-16 grid max-w-[1180px] gap-5 text-left md:grid-cols-3">
          {plans.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-3xl p-8 ${p.featured ? "bg-sage text-ink" : "bg-night ring-1 ring-white/10"}`}>
              <div className="text-xl font-medium">{p.name}</div>
              <div className="mt-6 text-6xl font-light tracking-tightest">${p.price}<span className="text-lg opacity-60">/mo</span></div>
              <p className={`mt-4 ${p.featured ? "text-ink/70" : "text-white/55"}`}>{p.blurb}</p>
              <div className="mt-6 font-medium">{p.resolutions}</div>
              <ul className="mt-4 flex-1 space-y-2 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
              <Link href={`/dashboard/billing?plan=${p.id}`} className={`mt-8 rounded-full py-3.5 text-center font-medium ${p.featured ? "bg-ink text-white" : "btn-sage"}`}>Upgrade to {p.name}</Link>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-24 max-w-3xl space-y-4 text-left">{faqs.map(([q, a]) => <details key={q} className="rounded-2xl border border-white/10 p-6"><summary className="cursor-pointer text-lg">{q}</summary><p className="mt-3 text-white/60">{a}</p></details>)}</div>
      </section><Footer />
    </main>
  );
}
