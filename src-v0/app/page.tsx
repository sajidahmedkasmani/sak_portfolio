import { pool } from '@/lib/db';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skill';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

async function getPortfolioData() {
  try {
    const [[profileRows], [skillRows], [projectRows], [experienceRows]] = await Promise.all([
      pool.query('SELECT * FROM Profile LIMIT 1'),
      pool.query('SELECT * FROM Skill ORDER BY `order` ASC'),
      pool.query('SELECT * FROM Project ORDER BY `order` ASC'),
      pool.query('SELECT * FROM Experience ORDER BY `order` ASC'),
    ]);
    return {
      profile: (profileRows as any[])[0],
      skills: skillRows as any[],
      projects: projectRows as any[],
      experience: experienceRows as any[],
    };
  } catch (error) {
    console.error("Database error:", error);
    return { profile: null, skills: [], projects: [], experience: [] };
  }
}

export default async function Home() {
  const { profile, skills, projects, experience } = await getPortfolioData();

  if (!profile) {
    return <div className="p-10 text-center text-red-600">No data was found in the database. Check whether the seed has run or not.</div>;
  }

  return (
    <main className="pf-paper pf-ink">
      <Navbar name={profile.name} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Experience experience={experience} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </main>
  );
}
