"use client";
import { motion } from "framer-motion";

export default function Skills({ skills }: { skills: any[] }) {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My <span className="text-indigo-400">Arsenal</span></h2>
          <p className="text-gray-400">Technologies and tools I use to build the future.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-6 py-4 bg-white/5 border border-white/10 text-gray-200 rounded-2xl text-md font-medium hover:bg-white/10 hover:border-indigo-500/50 transition-all cursor-default flex items-center gap-3"
            >
              {/* Optional: Add icons based on category here if you want */}
              {s.name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}