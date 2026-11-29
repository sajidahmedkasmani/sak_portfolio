import { rows } from "@/lib/data";
import { fetchFeed } from "@/lib/feeds";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Projects from "@/components/Projects";
import Business from "@/components/Business";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic"; // DB ka data har visit par fresh (store feed alag se 5 min cache hoti hai)

async function productsFor(b: any, all: any[]) {
  if (!b) return [];
  if (b.feed_url) {
    const live = await fetchFeed(b.feed_url, 4);
    if (live.length) return live;                      // feed band ho to manual products dikha do
  }
  return all.filter((p) => p.business_id === b.id).slice(0, 4).map((p) => ({ name: p.name, price: p.price || undefined, image: p.image || undefined, url: p.url || undefined }));
}

export default async function Home() {
  const [[profile], skills, projects, education, businesses, products, gallery] = await Promise.all([
    rows("SELECT * FROM Profile LIMIT 1"),
    rows("SELECT * FROM Skill ORDER BY `order`, id"),
    rows("SELECT * FROM Project ORDER BY `order`, id"),
    rows("SELECT * FROM Education ORDER BY `order`, id"),
    rows("SELECT * FROM Business ORDER BY `order`, id LIMIT 2"),
    rows("SELECT * FROM Product ORDER BY `order`, id"),
    rows("SELECT * FROM Gallery ORDER BY `order`, id DESC"),
  ]);

  if (!profile) {
    return <div className="p-10 text-center text-red-600">No profile data found. Run the SQL migration and seed first.</div>;
  }

  const [b1, b2] = businesses;
  const [p1, p2] = await Promise.all([productsFor(b1, products), productsFor(b2, products)]);

  return (
    <main>
      <Navbar name={profile.name} />
      <Hero profile={profile} skills={skills} />
      <About profile={profile} projects={projects.length} skills={skills.length} />
      <Journey education={education} skills={skills} />
      <Projects projects={projects} />
      <Business business={b1} products={p1} index={1} tone="paper" />
      <Business business={b2} products={p2} index={2} tone="white" />
      <Gallery items={gallery} />
      <Footer profile={profile} />
    </main>
  );
}
