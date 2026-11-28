import { getSocials } from "@/lib/socials";

export default function Footer({ profile }: { profile: any }) {
  const links = getSocials(profile);

  return (
    <footer className="px-6 py-8 pf-ink-bg text-white/60 text-sm border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
