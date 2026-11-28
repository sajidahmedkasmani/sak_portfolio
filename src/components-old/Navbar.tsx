"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all ${scrolled ? "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-md" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="#home" className="text-2xl font-bold text-blue-500">Portfolio.</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="hover:text-blue-500 transition-colors font-medium">
              {l.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-6 pb-4 flex flex-col gap-4 border-b dark:border-gray-800">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="hover:text-blue-500 font-medium">
              {l.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}