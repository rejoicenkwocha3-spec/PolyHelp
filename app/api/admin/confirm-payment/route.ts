import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
// Trusted admin confirmation: POST {email, plan, reference} with Authorization: Bearer ADMIN_SECRET
export async function POST(req: Request) {
  const secret = process.env.ADMIN_SECRET, role = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret || !role || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { email, plan, reference } = await req.json().catch(() => ({}));
  if (!email || !["starter", "growth", "scale"].includes(plan)) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, role);
  const { data: users } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const u = users?.users.find((x) => x.email?.toLowerCase() === String(email).toLowerCase());
  if (!u) return NextResponse.json({ error: "No such user" }, { status: 404 });
  await admin.from("profiles").upsert({ id: u.id, plan });
  await admin.from("payments").insert({ user_id: u.id, email, plan, reference });
  return NextResponse.json({ ok: true });
}
