import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { rows } from "@/lib/data";
import { PLATFORMS } from "@/lib/socials";
import { logout, updateProfile, updateSocials, updateBusiness, saveItem, deleteItem } from "./actions";
import { Field, FieldBy, Save, Card, type F } from "./ui";
import DeleteButton from "./DeleteButton";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "social", label: "Social links" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "businesses", label: "Businesses" },
  { id: "gallery", label: "Gallery" },
  { id: "messages", label: "Messages" },
];

const ORDER: F = { name: "order", label: "Order", kind: "number", hint: "Chhota number pehle." };

const EDU: F[] = [
  { name: "type", label: "Type", kind: "select", options: [["education", "Education"], ["course", "Course / training"]] },
  { name: "title", label: "Institution", required: true, placeholder: "Smart School" },
  { name: "detail", label: "Class / program", placeholder: "Matric" },
  { name: "period", label: "Period (optional)", placeholder: "Aug 2024 - Sep 2025" },
  ORDER,
];
const SKILL: F[] = [{ name: "category", label: "Category", required: true, placeholder: "Frontend" }, { name: "name", label: "Skill", required: true, placeholder: "React" }, ORDER];
const PROJECT: F[] = [
  { name: "title", label: "Title", required: true },
  { name: "category", label: "Category", kind: "select", options: [["web", "Web & apps"], ["ml", "Data science & ML"]] },
  { name: "tech", label: "Tech", required: true, placeholder: "Next.js, MySQL", hint: "Commas se alag karein." },
  { name: "live", label: "Live link", placeholder: "https://" },
  { name: "github", label: "GitHub link", placeholder: "https://github.com/..." },
  ORDER,
  { name: "description", label: "Description", kind: "area", required: true, wide: true },
  { name: "featured", label: "Featured", kind: "check" },
];
const GALLERY: F[] = [
  { name: "type", label: "Type", kind: "select", options: [["image", "Image"], ["video", "Video"]] },
  { name: "src", label: "File or link", required: true, placeholder: "/gallery/photo1.jpg", hint: "Image: public/gallery/ mein rakh kar path likhein ya full URL. Video: mp4 path ya YouTube link." },
  { name: "caption", label: "Caption", wide: true },
  ORDER,
];

/* Ek reusable "add + edit list" block */
function Collection({ table, title, note, fields, items, heading, sub, extraFields }: {
  table: string; title: string; note?: string; fields: F[]; items: any[]; heading: (i: any) => string; sub: (i: any) => string; extraFields?: F[];
}) {
  const all = extraFields ? [...extraFields, ...fields] : fields;
  return (
    <>
      <Card title={`Add: ${title}`} note={note}>
        <form action={saveItem} className="grid sm:grid-cols-2 gap-5">
          <input type="hidden" name="_table" value={table} />
          {all.map((f) => <FieldBy key={f.name} f={f} />)}
          <div className="sm:col-span-2"><Save>Add</Save></div>
        </form>
      </Card>
      <Card title={title} note={items.length ? "Kisi par click karein edit karne ke liye." : "Abhi kuch nahi. Upar se add karein."}>
        <div className="border-t pf-line">
          {items.map((it) => (
            <details key={it.id} className="group border-b pf-line">
              <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none">
                <span><span className="font-bold text-lg">{heading(it)}</span><span className="block pf-muted text-sm line-clamp-1">{sub(it)}</span></span>
                <span className="pf-accent text-sm font-semibold group-open:hidden">Edit</span>
                <span className="pf-muted text-sm font-semibold hidden group-open:inline">Close</span>
              </summary>
              <form action={saveItem} className="grid sm:grid-cols-2 gap-5 pb-6">
                <input type="hidden" name="_table" value={table} />
                <input type="hidden" name="id" value={it.id} />
                {all.map((f) => <FieldBy key={f.name} f={f} value={it[f.name]} />)}
                <div className="sm:col-span-2 flex items-center gap-2"><Save>Save changes</Save><DeleteButton action={deleteItem} message={`Delete "${heading(it)}"?`} /></div>
              </form>
            </details>
          ))}
        </div>
      </Card>
    </>
  );
}

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ tab?: string; saved?: string }> }) {
  await requireAuth();
  const sp = await searchParams;
  const tab = TABS.some((t) => t.id === sp.tab) ? (sp.tab as string) : "profile";

  const [[profile], education, skills, projects, businesses, products, gallery, messages] = await Promise.all([
    rows("SELECT * FROM Profile LIMIT 1"),
    rows("SELECT * FROM Education ORDER BY `order`, id"),
    rows("SELECT * FROM Skill ORDER BY category, `order`, id"),
    rows("SELECT * FROM Project ORDER BY `order`, id"),
    rows("SELECT * FROM Business ORDER BY `order`, id LIMIT 2"),
    rows("SELECT * FROM Product ORDER BY business_id, `order`, id"),
    rows("SELECT * FROM Gallery ORDER BY `order`, id DESC"),
    rows("SELECT * FROM Message ORDER BY id DESC LIMIT 100"),
  ]);
  const counts: Record<string, number> = { social: PLATFORMS.filter((p) => profile?.[p.key]).length, education: education.length, skills: skills.length, projects: projects.length, businesses: products.length, gallery: gallery.length, messages: messages.length };
  const bizName = (id: number) => businesses.find((b) => b.id === id)?.name ?? "Business";
  const current = TABS.find((t) => t.id === tab)!;

  return (
    <div className="min-h-screen md:grid md:grid-cols-[17rem_1fr]">
      {sp.saved && <div role="status" className="pf-toast fixed top-4 right-4 z-50 pf-ink-bg font-medium px-5 py-3 rounded-xl shadow-lg">Saved. Your site is updated.</div>}

      <aside className="pf-ink-bg md:sticky md:top-0 md:h-screen flex md:flex-col">
        <div className="hidden md:block px-7 pt-8 pb-6">
          <p className="pf-display font-bold text-xl">{profile?.name || "Portfolio"}</p>
          <p className="text-white/50 text-sm mt-1">Admin panel</p>
        </div>
        <nav className="flex md:flex-col gap-1 p-3 md:px-4 overflow-x-auto pf-noscroll flex-1" aria-label="Sections">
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
            <Card title="Your details" note="Hero, About aur footer mein dikhta hai.">
              <form action={updateProfile} className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name" name="name" defaultValue={profile?.name} required />
                <Field label="Role" name="role" defaultValue={profile?.role} placeholder="Full-stack developer & data scientist" />
                <Field label="Email" name="email" defaultValue={profile?.email} />
                <Field label="Location" name="location" defaultValue={profile?.location} placeholder="Karachi, Pakistan" />
                <Field label="Tagline" name="tagline" kind="area" wide defaultValue={profile?.tagline} hint="Hero mein roles ke neeche. Ek ya do line." />
                <Field label="Who is you? (About paragraph)" name="bio" kind="area" wide defaultValue={profile?.bio} hint="About section ka paragraph." />
                <div className="sm:col-span-2 flex items-center gap-5">
                  <div className="pf-accent-bg rounded-2xl w-24 h-28 shrink-0 overflow-hidden relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={profile?.image || "/profile.webp"} alt="Current photo" className="absolute inset-0 w-full h-full object-cover object-bottom" />
                  </div>
                  <div className="flex-1"><Field label="Photo path" name="image" defaultValue={profile?.image} placeholder="/profile.webp" hint="File ko public/ folder mein rakhein, yahan uska path likhein." /></div>
                </div>
                <div className="sm:col-span-2"><Save>Save profile</Save></div>
              </form>
            </Card>
          )}

          {tab === "social" && (
            <Card title="Where people can find you" note="Khaali field site par nahi dikhegi. https:// khud lag jata hai.">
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

          {tab === "education" && <Collection table="Education" title="Education & courses" note="School/college wali entries 'Education' mein, courses 'Course / training' mein jaati hain." fields={EDU} items={education} heading={(i) => i.title} sub={(i) => `${i.type === "course" ? "Course" : "Education"} · ${i.detail ?? ""} ${i.period ?? ""}`} />}
          {tab === "skills" && <Collection table="Skill" title="Skills" fields={SKILL} items={skills} heading={(i) => i.name} sub={(i) => i.category} />}
          {tab === "projects" && <Collection table="Project" title="Projects" fields={PROJECT} items={projects} heading={(i) => i.title} sub={(i) => `${i.category === "ml" ? "Data science & ML" : "Web & apps"} · ${i.tech}`} />}
          {tab === "gallery" && <Collection table="Gallery" title="Gallery" note="Nayi photo ya video yahan add karte hi carousel mein aa jati hai." fields={GALLERY} items={gallery} heading={(i) => i.caption || i.src} sub={(i) => `${i.type} · ${i.src}`} />}

          {tab === "businesses" && (
            <>
              {businesses.map((b, i) => (
                <Card key={b.id} title={`Business ${i + 1}`} note="Feed link do to products live store se khud aate rahenge (har 5 min).">
                  <form action={updateBusiness} className="grid sm:grid-cols-2 gap-5">
                    <input type="hidden" name="id" value={b.id} />
                    <Field label="Business name" name="name" defaultValue={b.name} required />
                    <Field label="Store / website" name="url" defaultValue={b.url} placeholder="https://" />
                    <Field label="Tagline" name="tagline" wide defaultValue={b.tagline} />
                    <Field label="Live products feed (optional)" name="feed_url" wide defaultValue={b.feed_url} placeholder="https://yourstore.com/products.json"
                      hint="Shopify: https://store.com/products.json?limit=8 · WooCommerce: https://store.com/wp-json/wc/store/v1/products?orderby=date&order=desc&per_page=8" />
                    <div className="sm:col-span-2"><Save>Save business</Save></div>
                  </form>
                </Card>
              ))}
              {businesses.length === 0 && <Card title="No businesses yet"><p className="pf-muted">admin-migration.sql chalayein, wo 2 businesses bana deta hai.</p></Card>}
              <Collection table="Product" title="Manual products" note="Agar feed nahi hai (ya feed band ho jaye) to ye products dikhte hain. Har business ke pehle 4."
                extraFields={[{ name: "business_id", label: "Business", kind: "select", options: businesses.map((b) => [String(b.id), b.name]) as [string, string][] }]}
                fields={[{ name: "name", label: "Product name", required: true }, { name: "price", label: "Price", placeholder: "Rs 2,499" }, { name: "image", label: "Image", placeholder: "/products/item1.jpg or https://...", wide: true }, { name: "url", label: "Product link", wide: true }, ORDER]}
                items={products} heading={(i) => i.name} sub={(i) => `${bizName(i.business_id)} · ${i.price ?? ""}`} />
            </>
          )}

          {tab === "messages" && (
            <Card title="Contact form messages" note={messages.length ? undefined : "Abhi koi message nahi aaya."}>
              <div className="border-t pf-line">
                {messages.map((m) => (
                  <article key={m.id} className="py-6 border-b pf-line">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-bold text-lg">{m.name}</p>
                        <a href={`mailto:${m.email}`} className="pf-accent text-sm font-medium">{m.email}</a>
                        <span className="pf-muted text-sm"> · {new Date(m.created_at).toLocaleString()}</span>
                      </div>
                      <form action={deleteItem}><input type="hidden" name="_table" value="Message" /><input type="hidden" name="id" value={m.id} /><DeleteButton action={deleteItem} message="Delete this message?" /></form>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap leading-relaxed">{m.message}</p>
                  </article>
                ))}
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
