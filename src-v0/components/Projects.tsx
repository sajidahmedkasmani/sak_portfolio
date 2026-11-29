import { ArrowUpRight } from "lucide-react";

export default function Projects({ projects }: { projects: any[] }) {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 pf-surface border-y pf-line">
      <div className="max-w-6xl mx-auto">
        <h2 className="pf-display font-bold text-4xl md:text-5xl leading-[1.05] max-w-2xl">
          Projects and ventures
        </h2>
        <p className="pf-muted text-lg mt-5 max-w-xl">
          Web apps, data science work and the businesses I run.
        </p>

        <ul className="mt-14 border-t pf-line">
          {projects.map((p) => {
            const tech: string[] = (p.tech || "").split(",").map((t: string) => t.trim()).filter(Boolean);
            const body = (
              <>
                <h3 className="pf-display font-bold text-2xl md:text-3xl">{p.title}</h3>
                <div>
                  <p className="pf-muted text-base md:text-lg leading-relaxed max-w-xl">{p.description}</p>
                  {tech.length > 0 && (
                    <p className="mt-4 text-sm font-medium pf-ink flex flex-wrap gap-x-4 gap-y-1">
                      {tech.map((t) => (
                        <span key={t} className="pf-accent">{t}</span>
                      ))}
                    </p>
                  )}
                </div>
                {p.live ? <ArrowUpRight size={28} className="hidden md:block pf-accent" aria-hidden="true" /> : <span />}
              </>
            );
            const cls = "pf-row grid md:grid-cols-[1fr_1.6fr_auto] gap-4 md:gap-12 items-start py-9 px-2 md:px-4 -mx-2 md:-mx-4";
            return (
              <li key={p.id} className="border-b pf-line">
                {p.live ? (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
