"use client";
import { motion } from "framer-motion";

export default function Experience({ experience }: { experience: any[] }) {
  return (
    <section id="experience" className="py-24 px-6 bg-black/20 border-y border-white/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">
          My <span className="text-indigo-400">Journey</span>
        </h2>

        <div className="relative border-l border-white/20 pl-8 space-y-12">
          {experience.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-2 w-5 h-5 bg-[#030712] border-2 border-indigo-500 rounded-full" />
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                <p className="text-sm text-indigo-400 font-semibold mb-2">{e.period}</p>
                <h3 className="text-xl font-bold text-white">{e.role}</h3>
                <p className="text-gray-400 font-medium mb-3">{e.company}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{e.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}