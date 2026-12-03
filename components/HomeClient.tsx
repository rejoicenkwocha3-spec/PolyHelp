"use client";
import Link from "next/link";
import { useState } from "react";

const industries = [
  { k: "Financial services", cta: "AI CX for financial services", brand: "northbank", big: "7M", bigL: "Users", s: "15%", sL: "Improvement in customer satisfaction", q: ["Can you verify your date of birth?", "April 5, 1983."], g: "from-amber-900/60 to-stone-900" },
  { k: "Betting & gaming", cta: "AI CX for betting & gaming", brand: "playmark", big: "3.2M", bigL: "Players", s: "41%", sL: "Faster response on payouts", q: ["Where is my withdrawal?", "Sent Monday, order #4821."], g: "from-emerald-900/60 to-stone-900" },
  { k: "Retail & ecommerce", cta: "AI CX for retail & ecommerce", brand: "shopline", big: "2.1M", bigL: "Orders / year", s: "58%", sL: "Of returns handled without an agent", q: ["I want to return these shoes.", "Bought online last week."], g: "from-rose-900/60 to-stone-900" },
  { k: "Technology", cta: "AI CX for technology", brand: "stackly", big: "900K", bigL: "Active accounts", s: "47%", sL: "Reduction in ticket backlog", q: ["My API key stopped working.", "It was rotated yesterday."], g: "from-sky-900/60 to-stone-900" },
  { k: "Travel", cta: "AI CX for travel", brand: "wayfarer", big: "1.4M", bigL: "Travellers", s: "63%", sL: "Of rebookings fully automated", q: ["My flight was cancelled.", "Booking ref QX7P2L."], g: "from-indigo-900/60 to-stone-900" },
];

export function Industries() {
  const [i, setI] = useState(0); const d = industries[i];
  return (
    <div className="mt-14 grid gap-5 lg:grid-cols-[250px_1fr_1fr]">
      <div className="flex gap-3 overflow-x-auto lg:flex-col lg:overflow-visible">
        {industries.map((x, n) => (
          <button key={x.k} onClick={() => setI(n)} className={`shrink-0 rounded-full px-6 py-4 text-left text-[17px] transition ${n === i ? "bg-clay text-ink" : "border border-white/15 text-white/90 hover:bg-white/5"}`}>{x.k}</button>
        ))}
      </div>
      <div key={d.k} className={`fade-up relative min-h-[420px] overflow-hidden rounded-3xl bg-gradient-to-br ${d.g}`}>
        <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(circle at 20% 30%, rgba(255,255,255,.25), transparent 40%)" }} />
        <div className="absolute left-8 right-[-60px] top-24 rounded-3xl bg-white/85 p-6 text-ink shadow-xl">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-xs text-white">AI</span><div><div className="text-xs text-black/40">AI Agent</div><div className="text-[15px]">{d.q[0]}</div></div></div>
          <div className="mt-5 flex items-center gap-3"><span className="h-10 w-10 rounded-full bg-black/20" /><div><div className="text-xs text-black/40">Customer</div><div className="text-[15px]">{d.q[1]}</div></div></div>
        </div>
        <Link href="/signup" className="btn-sage absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-7 py-3.5 text-[17px]">{d.cta}</Link>
      </div>
      <div className="flex min-h-[420px] flex-col rounded-3xl bg-ink p-8 ring-1 ring-white/10">
        <div className="text-xl font-semibold">{d.brand}</div>
        <div className="mt-14 text-7xl font-light tracking-tightest">{d.big}</div>
        <div className="mt-2 text-sm uppercase tracking-wider text-white/60">{d.bigL}</div>
        <hr className="my-6 border-white/10" />
        <div className="text-5xl font-light">{d.s}</div>
        <div className="mt-2 text-sm uppercase tracking-wider text-white/60">{d.sL}</div>
        <Link href="/p/case-studies" className="mt-auto pt-8">View case study →</Link>
      </div>
    </div>
  );
}

const acc = [
  { t: "Continuously improve AI agent performance", d: "Test, analyze and tune agent behavior with tools built for the enterprise. Coach replies in plain language and see the effect immediately." },
  { t: "Deliver omnichannel, multilingual CX", d: "One agent, one brain: the same knowledge and rules power chat, email and voice, in the languages your customers use." },
  { t: "Extend PolyHelp to your enterprise workflows", d: "Connect order systems, billing, helpdesks and CRMs so the agent can take real actions, not just answer questions." },
  { t: "Smart, accurate, safe, and CX-tuned", d: "Guardrails, monitoring and audit trails keep every response accurate, on-brand and compliant." },
];
export function Platform() {
  const [o, setO] = useState(0);
  const [pick, setPick] = useState(3);
  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="border-t border-white/15">
        {acc.map((a, n) => (
          <div key={a.t} className="border-b border-white/15">
            <button onClick={() => setO(n)} className="flex w-full items-center justify-between py-7 text-left text-[26px] font-light tracking-tight">
              <span className={n === o ? "text-white" : "text-white/60"}>{a.t}</span><span className="text-2xl text-white/60">{n === o ? "–" : "+"}</span>
            </button>
            {n === o && <p className="fade-up pb-7 pr-10 text-lg leading-relaxed text-white/60">{a.d}</p>}
          </div>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-600 via-stone-800 to-rose-900/70 p-6 sm:p-12">
        <div className="rounded-3xl bg-cream p-6 text-ink shadow-2xl">
          <div className="text-lg">When replying to</div>
          <div className="mt-2 rounded-xl border border-black/10 bg-white px-4 py-3">Conversations about returns and exchanges</div>
          <div className="mt-6 font-medium">Your AI agent should do the following:</div>
          {["Use knowledge base", "Run an action", "Follow a process", "Send a message"].map((x, n) => (
            <label key={x} className="mt-3 flex cursor-pointer items-center gap-3"><span onClick={() => setPick(n)} className={`grid h-6 w-6 place-items-center rounded-full border ${pick === n ? "border-ink" : "border-black/20"}`}>{pick === n && <span className="h-3 w-3 rounded-full bg-ink" />}</span>{x}</label>
          ))}
          <div className="mt-6">Coach your AI agent on how to respond</div>
          <div className="mt-2 rounded-xl border border-black/10 bg-white px-4 py-3">First ask the customer to confirm if they purchased online or in-store.</div>
          <div className="mt-4 flex items-start gap-3"><span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-[10px] text-white">AI</span><div className="rounded-xl bg-yellow-200 px-4 py-3">Got it! Next time I&apos;ll say something like… Happy to help! Did you purchase online or in-store?</div></div>
        </div>
      </div>
    </div>
  );
}
