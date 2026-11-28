"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact({ profile }: { profile: any }) {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Let's Build Something <span className="text-indigo-400">Great</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Interested in collaborating, sponsoring, or doing business? Drop a message.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-8"
          >
            <div>
              <p className="text-sm text-gray-500 mb-1">Email Me</p>
              <a href={`mailto:${profile.email}`} className="text-white hover:text-indigo-400 transition-colors font-medium">
                {profile.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Location</p>
              <p className="text-white font-medium">{profile.location}</p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <p className="text-sm text-gray-400">Currently open for business inquiries and sponsorships.</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}
            className="md:col-span-3 space-y-4"
          >
            <input type="text" placeholder="Your Name" required className="w-full px-5 py-4 bg-black/50 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 text-white placeholder-gray-500 transition-colors" />
            <input type="email" placeholder="Your Email" required className="w-full px-5 py-4 bg-black/50 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 text-white placeholder-gray-500 transition-colors" />
            <textarea placeholder="Your Message" required rows={4} className="w-full px-5 py-4 bg-black/50 border border-white/10 rounded-xl focus:outline-none focus:border-indigo-500 text-white placeholder-gray-500 transition-colors resize-none" />
            <button type="submit" className="w-full px-6 py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition-colors font-semibold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
              <Send size={18} /> {sent ? "Message Sent! ✓" : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}