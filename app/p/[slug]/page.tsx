import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { pages } from "@/lib/pages";
export function generateStaticParams() { return Object.keys(pages).map((slug) => ({ slug })); }
export default function Page({ params }: { params: { slug: string } }) {
  const p = pages[params.slug]; if (!p) notFound();
  return (
    <main className="bg-ink"><Nav />
      <section className="grid-bg px-6 pb-20 pt-44"><div className="mx-auto max-w-[1180px]">
        <h1 className="h-display max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-white/65">{p.lead}</p>
        <Link href="/signup" className="btn-sage mt-10 inline-block px-8 py-4">Get started</Link>
      </div></section>
      <section className="bg-night px-6 py-24"><div className="mx-auto grid max-w-[1180px] gap-8 md:grid-cols-3">
        {p.points.map(([t, d]) => <div key={t} className="border-t border-white/20 pt-6"><h3 className="text-2xl font-light">{t}</h3><p className="mt-3 text-white/55">{d}</p></div>)}
      </div></section><Footer />
    </main>
  );
}
