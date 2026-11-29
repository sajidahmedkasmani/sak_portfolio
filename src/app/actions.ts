"use server";
import { pool } from "@/lib/db";

export type ContactState = { ok: boolean; error?: string } | null;

// Public contact form: message DB mein save hota hai (admin panel > Messages mein dikhta hai).
export async function sendMessage(_prev: ContactState, f: FormData): Promise<ContactState> {
  if (String(f.get("company") ?? "")) return { ok: true }; // honeypot: bots ko chup chap "success" dikha do
  const name = String(f.get("name") ?? "").trim().slice(0, 120);
  const email = String(f.get("email") ?? "").trim().slice(0, 160);
  const message = String(f.get("message") ?? "").trim().slice(0, 3000);
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "Please fill in your name, a valid email and a message." };

  try {
    const [r] = await pool.query("SELECT COUNT(*) AS n FROM Message WHERE created_at > NOW() - INTERVAL 1 MINUTE");
    if (Number((r as any[])[0]?.n) >= 5) return { ok: false, error: "Too many messages right now. Please try again in a minute." };
    await pool.query("INSERT INTO Message (name, email, message) VALUES (?, ?, ?)", [name, email, message]);
    return { ok: true };
  } catch (e) {
    console.error("sendMessage:", e);
    return { ok: false, error: "Something went wrong. Please email me directly instead." };
  }
}
