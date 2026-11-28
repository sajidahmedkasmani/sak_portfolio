"use client";
import { motion } from "framer-motion";
import { Play, ArrowRight, Code2, Briefcase, Mail, Database, Video } from "lucide-react";

export default function Hero({ profile }: { profile: any }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Youngest Developer & Data Scientist
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight mb-6"
        >
          Hi, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500">
            {profile.name}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          {profile.tagline || "I build data-driven solutions, create content, and scale businesses. Pushing the boundaries of what's possible with code and data."}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#ventures" className="px-8 py-4 bg-white text-black hover:bg-gray-200 rounded-full font-bold transition-all flex items-center justify-center gap-2">
            Explore My Work <ArrowRight size={18} />
          </a>
          <a href="#youtube" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold transition-all flex items-center justify-center gap-2 backdrop-blur-md">
            <Video size={18} /> Watch YouTube
          </a>
        </motion.div>

        {/* Floating Stats/Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex gap-8 mt-16 text-gray-400"
        >
          {profile.github && <a href={profile.github} target="_blank" className="hover:text-white transition-colors"><Code2 size={24} /></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" className="hover:text-white transition-colors"><Briefcase size={24} /></a>}
          {profile.email && <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors"><Mail size={24} /></a>}
        </motion.div>
      </div>
    </section>
  );
}