"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Code2 } from "lucide-react";

export default function Projects({ projects }: { projects: any[] }) {
  return (
    <section id="ventures" className="py-24 px-6 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              My <span className="text-indigo-400">Work & Ventures</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              From web applications to data science projects and digital businesses.
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-indigo-500/50 hover:bg-white/10 transition-all duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                  {p.title.toLowerCase().includes('youtube') || p.title.toLowerCase().includes('channel') ? <Play size={24} /> : <Code2 size={24} />}
                </div>
                <a href={p.live || "#"} target="_blank" className="text-gray-500 hover:text-white transition-colors">
                  <ArrowUpRight size={24} />
                </a>
              </div>

              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">{p.title}</h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">{p.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {p.tech.split(',').map((t: string) => (
                  <span key={t} className="text-xs px-3 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-full">{t.trim()}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}