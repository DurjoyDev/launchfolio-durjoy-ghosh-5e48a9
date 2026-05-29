"use client";

import { Github, Linkedin, Twitter } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{ color: "var(--color-primary)" }}>About Me</span>
        <h2 className="text-4xl font-bold text-white mb-6">About Durjoy</h2>
        <p className="text-gray-400 leading-relaxed mb-8 max-w-2xl mx-auto">I am a full stack developer and problem solver based in Dhaka, Bangladesh. I specialize in building scalable, real-world applications with a strong focus on clean code, performance, and maintainable system design.

My journey began in Bhola, and later I moved to Jashore to pursue my B.Sc. in Computer Science & Engineering at Jashore University of Science and Technology (JUST). During this time, I developed production-level applications, participated in university hackathons, and solved over 1000+ algorithmic problems across various competitive programming platforms.

I am passionate about building meaningful systems — from individuals to global communities. I continuously seek opportunities to learn, grow, and take on new challenges.</p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://www.linkedin.com/in/durjoy-ghosh-just" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Linkedin className="w-4 h-4" /><span>LinkedIn</span></a>
            <a href="https://x.com/Durjoy_22" target="_blank" className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 text-gray-300 hover:border-white/30 transition-all hover:-translate-y-0.5"><Twitter className="w-4 h-4" /><span>Twitter</span></a>
        </div>
      </div>
    </section>
  );
}