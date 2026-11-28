"use server";

import { pool } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { PLATFORMS } from "@/lib/socials";
import { checkPassword, startSession, endSession, requireAuth } from "@/lib/auth";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => Number.parseInt(String(f.get(k) ?? "0"), 10) || 0;
const link = (v: string) => (!v ? null : /^https?:\/\//i.test(v) ? v : `https://${v}`);

// Har change ke baad: site refresh + admin par "Saved" message
function done(tab: string): never {
  revalidatePath("/");
  revalidatePath("/admin");
  redirect(`/admin?tab=${tab}&saved=1`);
}

/* ---------- AUTH ---------- */
export async function login(formData: FormData) {
  if (checkPassword(str(formData, "password"))) {
    await startSession();
    redirect("/admin");
  }
  await new Promise((r) => setTimeout(r, 800)); // brute-force ko slow karne ke liye
  redirect("/admin/login?error=1");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- PROFILE ---------- */
export async function updateProfile(f: FormData) {
  await requireAuth();
  await pool.query(
    "UPDATE Profile SET name=?, role=?, tagline=?, bio=?, email=?, location=?, image=? WHERE id=1",
    [str(f, "name"), str(f, "role"), str(f, "tagline"), str(f, "bio"), str(f, "email"), str(f, "location"), str(f, "image") || null]
  );
  done("profile");
}

/* ---------- SOCIAL LINKS ---------- */
export async function updateSocials(f: FormData) {
  await requireAuth();
  const cols = PLATFORMS.map((p) => `\`${p.key}\`=?`).join(", "); // keys constant list se aati hain, user input se nahi
  await pool.query(`UPDATE Profile SET ${cols} WHERE id=1`, PLATFORMS.map((p) => link(str(f, p.key))));
  done("social");
}

/* ---------- SKILLS ---------- */
export async function addSkill(f: FormData) {
  await requireAuth();
  await pool.query("INSERT INTO Skill (category, name, `order`) VALUES (?, ?, ?)", [str(f, "category"), str(f, "name"), num(f, "order")]);
  done("skills");
}
export async function updateSkill(f: FormData) {
  await requireAuth();
  await pool.query("UPDATE Skill SET category=?, name=?, `order`=? WHERE id=?", [str(f, "category"), str(f, "name"), num(f, "order"), num(f, "id")]);
  done("skills");
}
export async function deleteSkill(f: FormData) {
  await requireAuth();
  await pool.query("DELETE FROM Skill WHERE id=?", [num(f, "id")]);
  done("skills");
}

/* ---------- PROJECTS ---------- */
export async function addProject(f: FormData) {
  await requireAuth();
  await pool.query(
    "INSERT INTO Project (title, description, tech, github, live, featured, `order`) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [str(f, "title"), str(f, "description"), str(f, "tech"), link(str(f, "github")), link(str(f, "live")), f.get("featured") ? 1 : 0, num(f, "order")]
  );
  done("projects");
}
export async function updateProject(f: FormData) {
  await requireAuth();
  await pool.query(
    "UPDATE Project SET title=?, description=?, tech=?, github=?, live=?, featured=?, `order`=? WHERE id=?",
    [str(f, "title"), str(f, "description"), str(f, "tech"), link(str(f, "github")), link(str(f, "live")), f.get("featured") ? 1 : 0, num(f, "order"), num(f, "id")]
  );
  done("projects");
}
export async function deleteProject(f: FormData) {
  await requireAuth();
  await pool.query("DELETE FROM Project WHERE id=?", [num(f, "id")]);
  done("projects");
}

/* ---------- EXPERIENCE ---------- */
export async function addExperience(f: FormData) {
  await requireAuth();
  await pool.query(
    "INSERT INTO Experience (role, company, period, description, `order`) VALUES (?, ?, ?, ?, ?)",
    [str(f, "role"), str(f, "company"), str(f, "period"), str(f, "description"), num(f, "order")]
  );
  done("experience");
}
export async function updateExperience(f: FormData) {
  await requireAuth();
  await pool.query(
    "UPDATE Experience SET role=?, company=?, period=?, description=?, `order`=? WHERE id=?",
    [str(f, "role"), str(f, "company"), str(f, "period"), str(f, "description"), num(f, "order"), num(f, "id")]
  );
  done("experience");
}
export async function deleteExperience(f: FormData) {
  await requireAuth();
  await pool.query("DELETE FROM Experience WHERE id=?", [num(f, "id")]);
  done("experience");
}
