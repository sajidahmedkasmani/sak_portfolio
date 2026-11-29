"use client";
import { useState } from "react";
import { getSocials } from "@/lib/socials";

const field =
  "w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-white transition-colors";

export default function Contact({ profile }: { profile: any }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Abhi form mail app khol deta hai (mailto). Backend email API ban jaye to yahan fetch() laga dein.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="pf-ink-bg text-white py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-24">
        <div>
          <h2 className="pf-display font-bold text-4xl md:text-6xl leading-[1.02]">
            Have a project, a collab or a sponsorship in mind?
          </h2>
          <p className="text-white/70 text-lg mt-6 max-w-md">
            Tell me what you are working on. I reply to every serious message.
          </p>
          <a href={`mailto:${profile.email}`} className="inline-block mt-10 pf-display font-semibold text-2xl md:text-3xl underline underline-offset-8 decoration-white/30 hover:decoration-white break-all">
            {profile.email}
          </a>
          {profile.location && <p className="text-white/60 mt-4">Based in {profile.location}</p>}
          <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-10 text-white/80">
            {getSocials(profile).map((l) => (
              <li key={l.key}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-white/30 hover:decoration-white hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="space-y-4 self-center">
          <label className="block">
            <span className="sr-only">Your name</span>
            <input className={field} placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="block">
            <span className="sr-only">Your email</span>
            <input className={field} type="email" placeholder="Your email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="block">
            <span className="sr-only">Your message</span>
            <textarea className={`${field} resize-none`} rows={5} placeholder="What would you like to build or discuss?" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </label>
          <button type="submit" className="pf-btn w-full bg-white text-[color:var(--ink)] font-semibold py-4 rounded-xl hover:bg-white/90">
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
