import { ArrowDown } from "lucide-react";
import { getSocials } from "@/lib/socials";

export default function Hero({ profile }: { profile: any }) {
  const name: string = profile.name || "";
  const socials = getSocials(profile, ["instagram", "youtube", "linkedin"]);

  return (
    <section id="top" className="pt-32 pb-20 md:pt-40 md:pb-28 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.35fr_1fr] gap-14 lg:gap-20 items-center">
        <div>
          <h1 className="pf-display pf-rise font-extrabold text-6xl sm:text-7xl xl:text-8xl leading-[0.95]" style={{ ["--d" as any]: "0s" }}>
            {name}
          </h1>

          <p className="pf-rise pf-muted text-xl md:text-2xl leading-relaxed mt-8 max-w-xl" style={{ ["--d" as any]: ".12s" }}>
            {profile.tagline ||
              "Full-stack developer and data scientist building agentic AI systems, running two businesses, and sharing the journey online."}
          </p>

          <div className="pf-rise flex flex-wrap gap-3 mt-10" style={{ ["--d" as any]: ".24s" }}>
            <a href="#projects" className="pf-btn pf-accent-bg text-white font-semibold px-7 py-3.5 rounded-full hover:opacity-90 inline-flex items-center gap-2">
              See my work <ArrowDown size={18} />
            </a>
            <a href="#contact" className="pf-btn font-semibold px-7 py-3.5 rounded-full border-2 pf-line hover:bg-white">
              Get in touch
            </a>
          </div>

          {socials.length > 0 && (
            <p className="pf-rise mt-10 text-[15px] pf-muted" style={{ ["--d" as any]: ".36s" }}>
              <span className="pf-ink font-semibold">2K+ people follow along</span> on{" "}
              {socials.map((s, i) => (
                <span key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-[color:var(--line)] hover:decoration-[color:var(--accent)] pf-ink">
                    {s.label}
                  </a>
                  {i < socials.length - 2 ? ", " : i === socials.length - 2 ? " and " : ""}
                </span>
              ))}
              .
            </p>
          )}
        </div>

        {/* Portrait panel: profile.image ho to photo, warna initials */}
        <div className="pf-rise relative" style={{ ["--d" as any]: ".2s" }}>
          <div className="pf-accent-bg rounded-[2rem] aspect-[4/5] overflow-hidden relative">
            {/* Image DB ke profile.image se aati hai; na ho to /profile.webp (public folder) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.image || "/profile.webp"}
              alt={name}
              className="absolute inset-0 w-full h-full object-cover object-bottom"
              fetchPriority="high"
            />
          </div>
          <ul className="absolute -bottom-6 left-4 right-4 sm:left-8 sm:right-8 bg-white rounded-2xl border pf-line px-6 py-5 shadow-[0_12px_30px_-12px_rgba(15,26,43,0.25)] grid grid-cols-2 gap-y-2 gap-x-4 text-sm font-semibold">
            <li>Full-stack developer</li>
            <li>Data scientist</li>
            <li>Agentic AI</li>
            <li>Founder &amp; marketer</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
