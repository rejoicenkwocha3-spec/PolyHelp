import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Logo from "@/components/Logo";
const links = [["Overview", "/dashboard"], ["Knowledge", "/dashboard/knowledge"], ["Playground", "/dashboard/playground"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const { data: { user } } = await createClient().auth.getUser();
  if (!user) redirect("/login");
  return (
    <div className="min-h-screen bg-night md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-white/10 p-5 md:border-r">
        <Link href="/"><Logo /></Link>
        <nav className="mt-6 flex gap-1 overflow-x-auto md:mt-10 md:flex-col">{links.map(([t, h]) => <Link key={h} href={h} className="whitespace-nowrap rounded-xl px-4 py-2.5 text-white/75 hover:bg-white/5 hover:text-white">{t}</Link>)}</nav>
        <div className="mt-6 hidden text-xs text-white/40 md:block"><div className="truncate">{user.email}</div>
          <form action="/auth/signout" method="post"><button className="mt-2 text-white/70 hover:text-white">Sign out</button></form></div>
        <form action="/auth/signout" method="post" className="mt-3 md:hidden"><button className="text-sm text-white/60">Sign out</button></form>
      </aside>
      <main className="p-6 md:p-10">{children}</main>
    </div>
  );
}
