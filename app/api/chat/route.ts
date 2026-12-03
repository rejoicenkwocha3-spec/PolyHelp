import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { limits } from "@/lib/plans";
const Body = z.object({ question: z.string().min(1).max(1000) });
export async function POST(req: Request) {
  const s = createClient(); const { data: { user } } = await s.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid question" }, { status: 400 });
  const { question } = parsed.data;
  const { data: prof } = await s.from("profiles").select("plan").eq("id", user.id).maybeSingle();
  const start = new Date(); start.setDate(1); start.setHours(0, 0, 0, 0);
  const { count } = await s.from("conversations").select("id", { count: "exact", head: true }).eq("resolved", true).gte("created_at", start.toISOString());
  if ((count ?? 0) >= limits[prof?.plan || "free"]) return NextResponse.json({ error: "Monthly resolution limit reached. Upgrade your plan." }, { status: 429 });
  const { data: arts, error } = await s.from("knowledge_articles").select("title,body");
  if (error) return NextResponse.json({ error: "Database not set up: " + error.message }, { status: 500 });
  const words = question.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
  const ranked = (arts || []).map((a) => ({ a, score: words.filter((w) => (a.title + " " + a.body).toLowerCase().includes(w)).length })).filter((x) => x.score > 0).sort((x, y) => y.score - x.score).slice(0, 3);
  let answer = ""; let resolved = ranked.length > 0;
  if (!resolved) answer = "I couldn't find this in your knowledge base. Add an article that covers it and I'll be able to answer.";
  else if (process.env.GEMINI_API_KEY) {
    const ctx = ranked.map((r) => `## ${r.a.title}\n${r.a.body}`).join("\n\n");
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY }, body: JSON.stringify({ contents: [{ parts: [{ text: `You are a customer support agent. Answer ONLY from the context. If it is not covered, say so.\n\nContext:\n${ctx}\n\nQuestion: ${question}` }] }] }) });
      const j = await r.json(); answer = j?.candidates?.[0]?.content?.parts?.[0]?.text || ""; if (!answer) throw new Error("empty");
    } catch { return NextResponse.json({ error: "The AI provider failed. Try again." }, { status: 502 }); }
  } else answer = ranked[0].a.body.slice(0, 600) + (ranked[0].a.body.length > 600 ? "…" : "") + "\n\n(Retrieval-only mode: set GEMINI_API_KEY for generated answers.)";
  await s.from("conversations").insert({ question, answer, resolved });
  return NextResponse.json({ answer });
}
