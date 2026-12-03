import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LogoMark } from "@/components/Logo";
import { Industries, Platform } from "@/components/HomeClient";

const stats = [["8×", "More productive than human agents"], ["162%", "Increase in CSAT scores"], ["357%", "ROI on AI investment"], ["84%", "Automated resolution rate"]];
const stories = [
  { brand: "orbitly", h: "Deliver extraordinary experiences on all the", i: "channels", big: "42%", bigL: "Faster first response", quote: "We know the automated resolution rate will keep improving as the agent learns. The accuracy has been remarkable.", who: "Head of Support, Orbitly", g: "from-yellow-900/50" },
  { brand: "skyhop", h: "Make customer care efficient and", i: "deeply human", big: "50%", bigL: "Higher CSAT", quote: "Moving our assistant to a generative agent gave us faster resolutions and wait times under a minute.", who: "VP Customer Experience, Skyhop", g: "from-rose-900/50" },
];
const trust = [
  ["Industry-leading compliance", "Built around HIPAA, SOC 2, GDPR and PCI DSS practices to safeguard sensitive customer data."],
  ["Safety and accuracy controls", "Built-in safeguards reduce hallucinations, with continuous monitoring for accuracy and alignment."],
  ["Privacy by design", "High standards for data protection and zero-retention policies with model providers."],
  ["Enterprise-grade security", "Regular penetration testing, disaster recovery and business continuity planning."],
];
const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <section className={`px-6 py-28 ${className}`}><div className="mx-auto max-w-[1180px]">{children}</div></section>;

export default function Home() {
  return (
    <main>
      <Nav />
      <section className="grid-bg relative flex min-h-[100svh] flex-col items-center justify-center bg-ink px-6 pb-20 pt-40 text-center">
        <div className="fade-up flex items-center gap-5 text-4xl font-medium sm:text-6xl"><span className="flex items-center gap-2"><LogoMark size={52} />PolyHelp</span><span className="text-3xl text-white/70">+</span><span className="tracking-tight">Voice</span></div>
        <h1 className="h-display fade-up mt-16 max-w-5xl text-[clamp(2.8rem,7.5vw,6.5rem)]">The Future of Customer Work Starts Now</h1>
        <p className="fade-up mt-8 max-w-2xl text-lg text-white/70 sm:text-xl">A new kind of customer communications company, built to bring people and AI agents together to do more for every customer.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-sage px-8 py-4 text-lg">Get started →</Link><Link href="/login" className="btn-ghost px-8 py-4 text-lg">Sign in</Link></div>
      </section>

      <Section className="bg-night">
        <h2 className="h-display max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)]">Elevate your CX with AI agents proven to outperform humans</h2>
        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-amber-950/60 to-ink sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([n, l]) => <div key={l} className="border-white/10 p-8 lg:border-l lg:first:border-l-0"><div className="text-6xl font-light tracking-tight">{n}</div><div className="mt-6 text-sm uppercase tracking-wider text-sage">{l}</div></div>)}
        </div>
        <p className="mt-4 text-xs text-white/35">Illustrative benchmark targets for AI-led support programs, not guarantees.</p>
      </Section>

      <Section className="bg-[#111a21]">
        <h2 className="h-display max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)]">AI purpose-built for your industry&apos;s toughest challenges</h2>
        <Industries />
      </Section>

      <Section className="bg-night">
        <div className="space-y-5">
          {stories.map((s) => (
            <div key={s.brand} className="grid overflow-hidden rounded-3xl bg-ink ring-1 ring-white/10 lg:grid-cols-[1fr_1fr_1fr]">
              <div className={`flex min-h-[260px] items-end bg-gradient-to-br ${s.g} to-stone-900 p-10 text-4xl font-semibold`}>{s.brand}</div>
              <div className="p-10"><h3 className="text-4xl font-light leading-tight tracking-tight">{s.h} <em>{s.i}</em></h3><div className="mt-10 text-6xl font-light">{s.big}</div><div className="mt-1 text-sm uppercase tracking-wider text-white/50">{s.bigL}</div></div>
              <div className="border-white/10 p-10 lg:border-l"><div className="mb-5 h-14 w-14 rounded-full bg-white/15" /><hr className="border-white/10" /><p className="mt-6 text-white/55">&ldquo;{s.quote}&rdquo;</p><p className="mt-4 text-sm text-white/40">{s.who}</p></div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/35">Sample stories shown for illustration. Replace with real customer results.</p>
      </Section>

      <Section className="bg-night">
        <h2 className="h-display max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)]">Power personalized AI experiences at scale with PolyHelp&apos;s CX Platform</h2>
        <Platform />
      </Section>

      <Section className="bg-ink">
        <h2 className="h-display max-w-3xl text-[clamp(2.2rem,5vw,4.2rem)]">AI with enterprise-level <em>rigor</em></h2>
        <p className="mt-6 text-xl text-white/55">Built for teams that serve customers across the world.</p>
        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(([t, d], n) => <div key={t} className="border-t border-white/20 pt-8"><div className="mb-8 text-sage">{["◇", "✓", "▢", "⊕"][n]}</div><h3 className="text-2xl font-light leading-snug">{t}</h3><p className="mt-4 leading-relaxed text-white/55">{d}</p></div>)}
        </div>
        <Link href="/p/trust" className="btn-sage mt-14 inline-block px-7 py-4">Learn more about trust and safety</Link>
      </Section>

      <Section className="bg-night text-center">
        <h2 className="h-display mx-auto max-w-3xl text-[clamp(2.4rem,6vw,5rem)]">Ready to put AI agents to work?</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-sage px-8 py-4 text-lg">Get started</Link><Link href="/pricing" className="btn-ghost px-8 py-4 text-lg">See pricing</Link></div>
      </Section>
      <Footer />
    </main>
  );
}
