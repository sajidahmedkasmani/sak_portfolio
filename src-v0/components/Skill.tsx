export default function Skills({ skills }: { skills: any[] }) {
  // Agar Skill table mein `category` column hai to uske hisaab se group hoga, warna ek group.
  const groups = skills.reduce<Record<string, any[]>>((acc, s) => {
    const key = s.category || "Tools and technologies";
    (acc[key] = acc[key] || []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="pf-display font-bold text-4xl md:text-5xl max-w-2xl leading-[1.05]">
          What I work with
        </h2>

        <div className="mt-14">
          {Object.entries(groups).map(([category, items]) => (
            <div key={category} className="grid md:grid-cols-[14rem_1fr] gap-4 md:gap-12 py-8 border-t pf-line last:border-b">
              <h3 className="font-semibold text-lg">{category}</h3>
              <ul className="flex flex-wrap gap-x-3 gap-y-3">
                {items.map((s) => (
                  <li key={s.id} className="pf-surface border pf-line rounded-full px-4 py-1.5 text-[15px] font-medium">
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
