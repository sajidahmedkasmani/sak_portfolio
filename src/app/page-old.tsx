import { pool } from '@/lib/db';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skill';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Next.js Server Component mein direct database call karna allowed hai
async function getPortfolioData() {
  try {
    // 4 queries ek sath chala rahe hain (Promise.all se time bachega)
    const [profileRows] = await pool.query('SELECT * FROM Profile LIMIT 1');
    const [skillRows] = await pool.query('SELECT * FROM Skill ORDER BY `order` ASC');
    const [projectRows] = await pool.query('SELECT * FROM Project ORDER BY `order` ASC');
    const [experienceRows] = await pool.query('SELECT * FROM Experience ORDER BY `order` ASC');

    // TypeScript ko satisfy karne ke liye 'as any' use kar rahe hain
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
    return <div className="p-10 text-center text-red-500">Database se data nahi mila. Check karein ke seed chal gaya hai ya nahi.</div>;
  }

  return (
    <main className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
      <Navbar />
      {/* Ab hum data ko components mein props ke through bhej rahe hain */}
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