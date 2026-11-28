// TODO: stats ke numbers apne asli numbers se badal dein
const stats = [
  { value: "2K+", label: "followers across Instagram, YouTube and LinkedIn" },
  { value: "3+", label: "years of writing production code" },
  { value: "10+", label: "projects shipped and deployed" },
  { value: "2", label: "businesses built and running" },
];

export default function About({ profile }: { profile: any }) {
  return (
    <section id="about" className="py-24 md:py-32 px-6 pf-surface border-y pf-line">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-24">
        <div>
          <h2 className="pf-display font-bold text-4xl md:text-5xl leading-[1.05]">
            I build software, read data, and run businesses.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed pf-muted max-w-xl">
            <p>
              {profile.bio ||
                "I started with a single line of code and kept going: full-stack apps, machine learning models, and now agentic AI systems that do real work."}
            </p>
            <p>
              Alongside engineering, I market and grow my own ventures and share what I learn on YouTube, Instagram and LinkedIn, so the people who follow along see the whole process, not just the result.
            </p>
          </div>
        </div>

        <dl className="self-center">
          {stats.map((s) => (
            <div key={s.value} className="flex items-baseline gap-6 py-6 border-t pf-line last:border-b">
              <dt className="pf-display pf-accent font-extrabold text-5xl md:text-6xl w-32 shrink-0">{s.value}</dt>
              <dd className="pf-muted text-base md:text-lg">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
