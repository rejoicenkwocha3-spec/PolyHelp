import Link from "next/link";
import Logo from "./Logo";
const cols = [
  { h: "Platform", l: [["AI Agents", "/p/ai-agents"], ["Knowledge & Coaching", "/p/knowledge"], ["Omnichannel & Voice", "/p/omnichannel"], ["Integrations", "/p/integrations"], ["Analytics", "/p/analytics"]] },
  { h: "Industries", l: [["Financial services", "/p/financial-services"], ["Betting & gaming", "/p/betting-gaming"], ["Retail & ecommerce", "/p/retail-ecommerce"], ["Technology", "/p/technology"], ["Travel", "/p/travel"]] },
  { h: "Company", l: [["About", "/about"], ["Why PolyHelp", "/p/why-polyhelp"], ["Customers", "/p/customer-stories"], ["Contact", "/contact"], ["Pricing", "/pricing"]] },
  { h: "Resources", l: [["Blog", "/p/blog"], ["Help center", "/p/help-center"], ["Trust & safety", "/p/trust"], ["Sign in", "/login"], ["Get started", "/signup"]] },
];
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-20 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div><Logo /><p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">AI customer service that resolves conversations across chat, email and voice.</p></div>
        {cols.map((c) => (
          <div key={c.h}><div className="mb-4 text-xs uppercase tracking-widest text-white/40">{c.h}</div>
            <ul className="space-y-3 text-sm text-white/75">{c.l.map(([t, h]) => <li key={t}><Link href={h} className="hover:text-white">{t}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-3 border-t border-white/10 px-6 py-6 text-xs text-white/40">
        <span>© {new Date().getFullYear()} PolyHelp. All rights reserved.</span><span>Privacy · Terms · Security</span>
      </div>
    </footer>
  );
}
