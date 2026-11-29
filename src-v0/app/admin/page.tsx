import Link from "next/link";
import { pool } from "@/lib/db";
import { requireAuth } from "@/lib/auth";
import { PLATFORMS } from "@/lib/socials";
import { logout, updateProfile, updateSocials, addSkill, updateSkill, deleteSkill, addProject, updateProject, deleteProject, addExperience, updateExperience, deleteExperience } from "./actions";
import { Field, Area, Save, Card } from "./ui";
import DeleteButton from "./DeleteButton";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "social", label: "Social links" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
];

const rows = async (sql: string) => ((await pool.query(sql))[0] as any[]);

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ tab?: string; saved?: string }> }) {
  await requireAuth();
  const sp = await searchParams;
  const tab = TABS.some((t) => t.id === sp.tab) ? (sp.tab as string) : "profile";

  const [profile] = await rows("SELECT * FROM Profile LIMIT 1");
  const skills = await rows("SELECT * FROM Skill ORDER BY category, `order`, id");
  const projects = await rows("SELECT * FROM Project ORDER BY `order`, id");
  const experience = await rows("SELECT * FROM Experience ORDER BY `order`, id");
  const counts: Record<string, number> = { skills: skills.length, projects: projects.length, experience: experience.length, social: PLATFORMS.filter((p) => profile?.[p.key]).length };
  const categories = Array.from(new Set(skills.map((s) => s.category).filter(Boolean)));
  const current = TABS.find((t) => t.id === tab)!;

  return (
    <div className="min-h-screen md:grid md:grid-cols-[17rem_1fr]">
      {sp.saved && (
        <div role="status" className="pf-toast fixed top-4 right-4 z-50 pf-ink-bg text-white font-medium px-5 py-3 rounded-xl shadow-lg">
          Saved. Your site is updated.
        </div>
      )}

      {/* Sidebar */}
      <aside className="pf-ink-bg text-white md:sticky md:top-0 md:h-screen flex md:flex-col">
        <div className="hidden md:block px-7 pt-8 pb-6">
          <p className="pf-display font-bold text-xl">{profile?.name || "Portfolio"}</p>
          <p className="text-white/50 text-sm mt-1">Admin panel</p>
        </div>
        <nav className="flex md:flex-col gap-1 p-3 md:px-4 overflow-x-auto flex-1" aria-label="Sections">
          {TABS.map((t) => (
            <Link key={t.id} href={`/admin?tab=${t.id}`} aria-current={t.id === tab ? "page" : undefined}
              className={`flex items-center justify-between gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${t.id === tab ? "bg-white text-[color:var(--ink)]" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
              {t.label}
              {counts[t.id] !== undefined && <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${t.id === tab ? "pf-soft-bg pf-accent" : "bg-white/10"}`}>{counts[t.id]}</span>}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex flex-col gap-1 p-4 border-t border-white/10">
          <Link href="/" target="_blank" className="rounded-xl px-4 py-3 text-[15px] text-white/70 hover:bg-white/10 hover:text-white">View live site</Link>
          <form action={logout}><button className="w-full text-left rounded-xl px-4 py-3 text-[15px] text-white/70 hover:bg-white/10 hover:text-white">Log out</button></form>
        </div>
      </aside>

      {/* Content */}
      <main className="px-5 md:px-10 py-8 md:py-12 max-w-4xl w-full">
        <header className="flex items-end justify-between gap-4 mb-8">
          <h1 className="pf-display font-extrabold text-4xl md:text-5xl">{current.label}</h1>
          <div className="md:hidden flex gap-4 text-sm font-medium">
            <Link href="/" target="_blank" className="pf-accent">Site</Link>
            <form action={logout}><button className="pf-muted">Log out</button></form>
          </div>
        </header>

        <div className="space-y-6">
          {tab === "profile" && (
            <Card title="Your details" note="This display on the Hero, About, and Contact sections.">
              <form action={updateProfile} className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name" name="name" defaultValue={profile?.name} required />
                <Field label="Role" name="role" defaultValue={profile?.role} placeholder="Full-stack developer & data scientist" />
                <Field label="Email" name="email" type="email" defaultValue={profile?.email} />
                <Field label="Location" name="location" defaultValue={profile?.location} placeholder="Karachi, Pakistan" />
                <Area className="sm:col-span-2" label="Tagline" name="tagline" defaultValue={profile?.tagline} rows={2} hint="Below the name in the hero section." />
                <Area className="sm:col-span-2" label="About" name="bio" defaultValue={profile?.bio} rows={4} hint="The first paragraph of the 'About' section." />
                <div className="sm:col-span-2 flex items-center gap-5">
                  <div className="pf-accent-bg rounded-2xl w-24 h-28 shrink-0 overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={profile?.image || "/profile.webp"} alt="Current photo" className="absolute inset-0 w-full h-full object-cover object-bottom" />
                  </div>
                  <Field className="flex-1" label="Photo path" name="image" defaultValue={profile?.image} placeholder="/profile.webp" hint="Place the file in the 'public' folder, and enter its path here." />
                </div>
                <div className="sm:col-span-2"><Save>Save profile</Save></div>
              </form>
            </Card>
          )}

          {tab === "social" && (
            <Card title="Where people can find you" note="Blank field will not be displayed on the site. 'https://' is added automatically.">
              <form action={updateSocials} className="grid sm:grid-cols-2 gap-5">
                {PLATFORMS.map((p) => (
                  <div key={p.key}>
                    <Field label={p.label} name={p.key} defaultValue={profile?.[p.key]} placeholder={p.placeholder} />
                    <p className="text-xs mt-1.5 font-medium flex items-center gap-1.5">
                      <span className={`inline-block w-2 h-2 rounded-full ${profile?.[p.key] ? "bg-green-600" : "bg-[color:var(--line)]"}`} />
                      <span className="pf-muted">{profile?.[p.key] ? "Showing on site" : "Not added"}</span>
                    </p>
                  </div>
                ))}
                <div className="sm:col-span-2"><Save>Save links</Save></div>
              </form>
            </Card>
          )}

          {tab === "skills" && (
            <>
              <Card title="Add a skill" note="Order: Considers the smaller number first.">
                <form action={addSkill} className="grid sm:grid-cols-[1fr_1fr_6rem_auto] gap-4 items-end">
                  <label className="block">
                    <span className="block text-sm font-semibold mb-1.5">Category</span>
                    <input name="category" list="cats" required placeholder="Frontend" className="w-full px-4 py-3 rounded-xl bg-white border-2 pf-line text-[15px] focus:outline-none focus:border-[color:var(--accent)]" />
                    <datalist id="cats">{categories.map((c: string) => <option key={c} value={c} />)}</datalist>
                  </label>
                  <Field label="Skill" name="name" placeholder="React" required />
                  <Field label="Order" name="order" type="number" defaultValue={0} />
                  <Save>Add</Save>
                </form>
              </Card>
              <Card title="Your skills">
                {skills.length === 0 && <p className="pf-muted">Abhi koi skill nahi. Upar se add karein.</p>}
                <div className="space-y-2">
                  {skills.map((s) => (
                    <form key={s.id} action={updateSkill} className="grid sm:grid-cols-[1fr_1fr_5rem_auto_auto] gap-2 items-center">
                      <input type="hidden" name="id" value={s.id} />
                      <input name="category" defaultValue={s.category} aria-label="Category" className="px-3 py-2.5 rounded-lg bg-[color:var(--paper)] border pf-line text-sm" />
                      <input name="name" defaultValue={s.name} aria-label="Skill" className="px-3 py-2.5 rounded-lg bg-[color:var(--paper)] border pf-line text-sm font-semibold" />
                      <input name="order" type="number" defaultValue={s.order} aria-label="Order" className="px-3 py-2.5 rounded-lg bg-[color:var(--paper)] border pf-line text-sm" />
                      <button className="px-4 py-2.5 rounded-lg text-sm font-semibold pf-soft-bg pf-accent hover:opacity-80">Save</button>
                      <DeleteButton action={deleteSkill} message={`Delete "${s.name}"?`} />
                    </form>
                  ))}
                </div>
              </Card>
            </>
          )}

          {tab === "projects" && (
            <>
              <Card title="Add a project or venture">
                <form action={addProject} className="grid sm:grid-cols-2 gap-5">
                  <Field label="Title" name="title" required />
                  <Field label="Tech" name="tech" required placeholder="Next.js, MySQL, Python" hint="Seperate with commas ","." />
                  <Field label="Live link" name="live" placeholder="https://" />
                  <Field label="GitHub link" name="github" placeholder="https://github.com/..." />
                  <Area className="sm:col-span-2" label="Description" name="description" required rows={3} />
                  <Field label="Order" name="order" type="number" defaultValue={0} />
                  <label className="flex items-center gap-3 pt-7 font-medium"><input type="checkbox" name="featured" className="w-5 h-5 accent-[color:var(--accent)]" /> Featured</label>
                  <div className="sm:col-span-2"><Save>Add project</Save></div>
                </form>
              </Card>
              <Card title="Your projects" note="Click on something to edit it.">
                <div className="border-t pf-line">
                  {projects.map((p) => (
                    <details key={p.id} className="group border-b pf-line">
                      <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none">
                        <span><span className="font-bold text-lg">{p.title}</span><span className="block pf-muted text-sm line-clamp-1">{p.description}</span></span>
                        <span className="pf-accent text-sm font-semibold group-open:hidden">Edit</span>
                        <span className="pf-muted text-sm font-semibold hidden group-open:inline">Close</span>
                      </summary>
                      <form action={updateProject} className="grid sm:grid-cols-2 gap-5 pb-6">
                        <input type="hidden" name="id" value={p.id} />
                        <Field label="Title" name="title" defaultValue={p.title} required />
                        <Field label="Tech" name="tech" defaultValue={p.tech} required />
                        <Field label="Live link" name="live" defaultValue={p.live} />
                        <Field label="GitHub link" name="github" defaultValue={p.github} />
                        <Area className="sm:col-span-2" label="Description" name="description" defaultValue={p.description} required rows={3} />
                        <Field label="Order" name="order" type="number" defaultValue={p.order} />
                        <label className="flex items-center gap-3 pt-7 font-medium"><input type="checkbox" name="featured" defaultChecked={!!p.featured} className="w-5 h-5 accent-[color:var(--accent)]" /> Featured</label>
                        <div className="sm:col-span-2 flex items-center gap-2"><Save>Save changes</Save><DeleteButton action={deleteProject} message={`Delete "${p.title}"?`} /></div>
                      </form>
                    </details>
                  ))}
                </div>
              </Card>
            </>
          )}

          {tab === "experience" && (
            <>
              <Card title="Add experience">
                <form action={addExperience} className="grid sm:grid-cols-2 gap-5">
                  <Field label="Role" name="role" required />
                  <Field label="Company or channel" name="company" required />
                  <Field label="Period" name="period" required placeholder="2023 - Present" />
                  <Field label="Order" name="order" type="number" defaultValue={0} />
                  <Area className="sm:col-span-2" label="Description" name="description" required rows={3} />
                  <div className="sm:col-span-2"><Save>Add experience</Save></div>
                </form>
              </Card>
              <Card title="Your experience" note="Click on something to edit it.">
                <div className="border-t pf-line">
                  {experience.map((e) => (
                    <details key={e.id} className="group border-b pf-line">
                      <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none">
                        <span><span className="font-bold text-lg">{e.role}</span><span className="block pf-muted text-sm">{e.company} · {e.period}</span></span>
                        <span className="pf-accent text-sm font-semibold group-open:hidden">Edit</span>
                        <span className="pf-muted text-sm font-semibold hidden group-open:inline">Close</span>
                      </summary>
                      <form action={updateExperience} className="grid sm:grid-cols-2 gap-5 pb-6">
                        <input type="hidden" name="id" value={e.id} />
                        <Field label="Role" name="role" defaultValue={e.role} required />
                        <Field label="Company or channel" name="company" defaultValue={e.company} required />
                        <Field label="Period" name="period" defaultValue={e.period} required />
                        <Field label="Order" name="order" type="number" defaultValue={e.order} />
                        <Area className="sm:col-span-2" label="Description" name="description" defaultValue={e.description} required rows={3} />
                        <div className="sm:col-span-2 flex items-center gap-2"><Save>Save changes</Save><DeleteButton action={deleteExperience} message={`Delete "${e.role}"?`} /></div>
                      </form>
                    </details>
                  ))}
                </div>
              </Card>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
