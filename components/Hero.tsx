"use client";

import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Twitter } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-medium tracking-wide text-text-secondary uppercase">
              Available for work
            </span>
          </div>

          <h1 className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tighter mb-6">
            Building digital <br />
            <span className="text-gradient">experiences.</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary mb-10 max-w-lg leading-relaxed">
            Senior Frontend Engineer & UI/UX Designer specializing in building
            exceptional, high-quality websites and applications.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-background font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 hover-target group"
            >
              Let&apos;s Talk
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="w-full sm:w-auto px-8 py-4 rounded-full glass border border-white/10 text-white font-semibold hover:bg-white/5 transition-colors flex items-center justify-center gap-2 hover-target"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-text-secondary hover:text-white transition-colors hover-target p-2 -ml-2"
              >
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square rounded-3xl glass-card overflow-hidden group">
            {/* Abstract visual representation instead of a photo */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
            <div className="absolute inset-0 backdrop-blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary rounded-full mix-blend-screen filter blur-[64px] animate-pulse" />
            <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-accent rounded-full mix-blend-screen filter blur-[48px]" />

            {/* Overlay tech elements */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="glass px-4 py-2 rounded-lg font-mono text-xs">
                  React.js
                </div>
                <div className="glass px-4 py-2 rounded-lg font-mono text-xs">
                  Next.js
                </div>
              </div>
              <div className="flex justify-center">
                <div className="w-32 h-32 rounded-2xl glass border border-white/20 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <span className="font-space-grotesk font-bold text-4xl text-gradient">
                    UI/UX
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div className="glass px-4 py-2 rounded-lg font-mono text-xs">
                  Tailwind
                </div>
                <div className="glass px-4 py-2 rounded-lg font-mono text-xs">
                  Framer
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
