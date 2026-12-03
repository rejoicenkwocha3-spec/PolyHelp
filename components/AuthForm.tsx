"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Logo from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: { title: "Welcome back", btn: "Sign in" },
  signup: { title: "Create your PolyHelp account", btn: "Get started" },
  forgot: { title: "Reset your password", btn: "Send reset link" },
  reset: { title: "Choose a new password", btn: "Update password" },
};

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const next = useSearchParams().get("next") || "/dashboard";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(""); const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || "").trim(); const password = String(f.get("password") || "");
    const supabase = createClient();
    try {
      if (mode !== "forgot" && mode !== "login" && password.length < 8) throw new Error("Password must be at least 8 characters.");
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || "") }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        if (data.user && data.user.identities?.length === 0) throw new Error("An account with this email already exists. Try signing in.");
        if (data.session) { router.replace("/dashboard"); router.refresh(); return; }
        setMsg("Account created. Check your email to confirm, then sign in.");
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next.startsWith("/") ? next : "/dashboard"); router.refresh(); return;
      } else if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setMsg("Password updated. Redirecting…"); setTimeout(() => { router.replace("/dashboard"); router.refresh(); }, 800);
      }
    } catch (x: any) { setErr(x?.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }

  return (
    <main className="grid-bg grid min-h-screen place-items-center px-5 py-16">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex justify-center"><Logo /></Link>
        <div className="rounded-3xl border border-white/10 bg-night/90 p-8 backdrop-blur">
          <h1 className="text-3xl font-light tracking-tight">{copy[mode].title}</h1>
          <form onSubmit={submit} className="mt-8 space-y-4" noValidate={false}>
            {mode === "signup" && <input name="name" className="field" placeholder="Full name" autoComplete="name" required />}
            {mode !== "reset" && <input name="email" type="email" className="field" placeholder="Work email" autoComplete="email" required />}
            {mode !== "forgot" && <input name="password" type="password" className="field" placeholder="Password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={mode === "login" ? 1 : 8} />}
            {err && <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">{err}</p>}
            {msg && <p role="status" className="rounded-xl bg-sage/10 px-4 py-3 text-sm text-sage">{msg}</p>}
            <button disabled={busy} className="btn-sage w-full py-3.5 text-[16px] font-medium disabled:opacity-60">{busy ? "Please wait…" : copy[mode].btn}</button>
          </form>
          <div className="mt-6 space-y-2 text-center text-sm text-white/55">
            {mode === "login" && <><p><Link className="text-white hover:underline" href="/forgot-password">Forgot password?</Link></p><p>New here? <Link className="text-sage hover:underline" href="/signup">Get started</Link></p></>}
            {mode === "signup" && <p>Already have an account? <Link className="text-sage hover:underline" href="/login">Sign in</Link></p>}
            {mode === "forgot" && <p><Link className="text-sage hover:underline" href="/login">Back to sign in</Link></p>}
          </div>
        </div>
      </div>
    </main>
  );
}
