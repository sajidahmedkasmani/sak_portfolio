"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#projects" },
  { name: "Journey", href: "#experience" },
];

export default function Navbar({ name }: { name?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors border-b ${scrolled || open ? "pf-paper pf-line" : "border-transparent"}`}>
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="pf-display font-bold text-lg pf-ink">{name || "Portfolio"}</a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="text-sm font-medium pf-muted hover:text-[color:var(--ink)] transition-colors">
              {l.name}
            </a>
          ))}
          <a href="#contact" className="pf-btn pf-ink-bg text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:opacity-90">
            Work with me
          </a>
        </div>

        <button className="md:hidden p-2 -mr-2" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden pf-paper px-6 pb-6 pt-2 flex flex-col">
          {[...links, { name: "Contact", href: "#contact" }].map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium border-b pf-line">
              {l.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
