"use client";
import { motion } from "framer-motion";
import { Database } from "lucide-react";

export default function About({ profile }: { profile: any }) {
  return (
    <section id="about" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Decorative Box */}
            <div className="aspect-square rounded-3xl bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 border border-white/10 flex items-center justify-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity"></div>
              <div className="relative z-10 p-8 text-center backdrop-blur-sm bg-black/30 rounded-2xl border border-white/10">
                <Database size={48} className="text-indigo-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white">Data-Driven Mindset</h3>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              A Young Mind with <br /><span className="text-indigo-400">Big Ambitions</span>.
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              I don't just write code; I analyze data, build businesses, and create content. From writing my first line of code to deploying machine learning models, my journey has been about constant learning and execution.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Whether it's building a scalable web app, diving into data science to extract insights, or managing my YouTube channel, I strive for excellence in everything I do.
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 bg-white/5 border border-white/10 p-6 rounded-2xl">
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">3+</h4>
                <p className="text-gray-500 text-sm">Years Coding</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">10+</h4>
                <p className="text-gray-500 text-sm">Projects Deployed</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">50K+</h4>
                <p className="text-gray-500 text-sm">YouTube Views</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">2</h4>
                <p className="text-gray-500 text-sm">Businesses</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}