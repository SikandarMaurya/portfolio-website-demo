"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import Tilt from "react-parallax-tilt";

const categories = ["All", "Frontend", "Fullstack", "Design"];

const projects = [
  {
    id: 1,
    title: "Fintech Dashboard",
    category: "Frontend",
    image: "https://picsum.photos/seed/p1/800/600",
    tech: ["React", "Tailwind", "Recharts"],
  },
  {
    id: 2,
    title: "E-commerce Platform",
    category: "Fullstack",
    image: "https://picsum.photos/seed/p2/800/600",
    tech: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Design System",
    category: "Design",
    image: "https://picsum.photos/seed/p3/800/600",
    tech: ["Figma", "Storybook", "React"],
  },
  {
    id: 4,
    title: "Crypto Wallet App",
    category: "Frontend",
    image: "https://picsum.photos/seed/p4/800/600",
    tech: ["React Native", "TypeScript"],
  },
  {
    id: 5,
    title: "AI Content Generator",
    category: "Fullstack",
    image: "https://picsum.photos/seed/p5/800/600",
    tech: ["Next.js", "OpenAI", "Supabase"],
  },
  {
    id: 6,
    title: "Agency Landing Page",
    category: "Design",
    image: "https://picsum.photos/seed/p6/800/600",
    tech: ["Framer", "GSAP", "HTML/CSS"],
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(
    (project) =>
      activeCategory === "All" || project.category === activeCategory,
  );

  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <ScrollReveal>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Work.</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl">
              A selection of my recent projects, showcasing my expertise in
              frontend development and UI design.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all hover-target ${
                  activeCategory === category
                    ? "bg-primary text-white"
                    : "glass border border-foreground/10 text-text-secondary hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </ScrollReveal>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group glass-card rounded-3xl overflow-hidden h-full flex flex-col"
              >
                <Tilt
                  tiltMaxAngleX={5}
                  tiltMaxAngleY={5}
                  scale={1.02}
                  transitionSpeed={2500}
                  className="h-full flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden shrink-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <a
                        href="#"
                        className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 transition-transform hover-target"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                      <a
                        href="#"
                        className="w-12 h-12 rounded-full bg-surface/80 flex items-center justify-center text-white hover:scale-110 transition-transform hover-target backdrop-blur-md"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs font-semibold tracking-wider text-primary uppercase mb-2">
                      {project.category}
                    </div>
                    <h3 className="font-space-grotesk text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-full glass border border-foreground/5 text-xs text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
