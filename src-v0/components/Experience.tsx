export default function Experience({ experience }: { experience: any[] }) {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_2fr] gap-10 md:gap-20">
        <h2 className="pf-display font-bold text-4xl md:text-5xl leading-[1.05] md:sticky md:top-28 self-start">
          Experience
        </h2>

        <ol className="border-t pf-line">
          {experience.map((e) => (
            <li key={e.id} className="grid sm:grid-cols-[9rem_1fr] gap-2 sm:gap-8 py-8 border-b pf-line">
              <p className="pf-accent font-semibold text-[15px]">{e.period}</p>
              <div>
                <h3 className="font-bold text-xl">{e.role}</h3>
                <p className="pf-muted font-medium mt-0.5">{e.company}</p>
                <p className="pf-muted leading-relaxed mt-4 max-w-xl">{e.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
