"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { navMenus } from "@/lib/nav";

export default function Nav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex h-[66px] max-w-[1180px] items-center gap-2 rounded-full border border-white/10 bg-ink/70 pl-6 pr-2.5 backdrop-blur-xl" onMouseLeave={() => setOpen(null)}>
        <Link href="/" className="mr-4 shrink-0"><Logo /></Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {navMenus.map((m) => (
            <li key={m.label} className="relative" onMouseEnter={() => setOpen(m.label)}>
              <button className="flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] text-white/80 hover:text-white" aria-expanded={open === m.label}>
                {m.label}
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M1 1l4 4 4-4" /></svg>
              </button>
              {open === m.label && (
                <div className="absolute left-0 top-full w-72 pt-3">
                  <div className="rounded-2xl border border-white/10 bg-night p-2 shadow-2xl">
                    {m.items.map((i) => (
                      <Link key={i.h} href={i.h} className="block rounded-xl px-4 py-3 hover:bg-white/5">
                        <div className="text-sm font-medium">{i.t}</div><div className="text-xs text-white/50">{i.d}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
          <li><Link href="/p/why-polyhelp" className="rounded-full px-4 py-2 text-[15px] text-white/80 hover:text-white">Why PolyHelp</Link></li>
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/login" className="btn-ghost hidden px-5 py-3 text-[15px] sm:block">Sign in</Link>
          <Link href="/signup" className="btn-sage px-5 py-3 text-[15px] font-medium">Get started</Link>
          <button className="ml-1 grid h-11 w-11 place-items-center rounded-full border border-white/15 lg:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu">
            <svg width="18" height="14" viewBox="0 0 18 14" stroke="currentColor" strokeWidth="1.8"><path d="M1 1h16M1 7h16M1 13h16" /></svg>
          </button>
        </div>
      </nav>
      {mobile && (
        <div className="mx-auto mt-2 max-w-[1180px] overflow-auto rounded-3xl border border-white/10 bg-night p-4 lg:hidden" style={{ maxHeight: "75vh" }}>
          {navMenus.map((m) => (
            <div key={m.label} className="mb-3">
              <div className="px-3 py-1 text-xs uppercase tracking-widest text-white/40">{m.label}</div>
              {m.items.map((i) => <Link key={i.h} href={i.h} onClick={() => setMobile(false)} className="block rounded-lg px-3 py-2 text-white/80">{i.t}</Link>)}
            </div>
          ))}
          <Link href="/login" className="btn-ghost mt-2 block py-3 text-center sm:hidden">Sign in</Link>
        </div>
      )}
    </header>
  );
}
