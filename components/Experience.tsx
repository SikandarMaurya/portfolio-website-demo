"use client";

import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "TechVision Inc.",
    period: "2022 - Present",
    desc: "Leading the frontend architecture for a suite of enterprise applications. Mentoring junior developers and establishing best practices.",
  },
  {
    role: "UI/UX Designer & Developer",
    company: "Creative Digital",
    period: "2019 - 2022",
    desc: "Designed and developed high-converting landing pages and e-commerce platforms. Improved overall user engagement by 40%.",
  },
  {
    role: "Frontend Web Developer",
    company: "Startup Hub",
    period: "2017 - 2019",
    desc: "Built responsive web applications from scratch using React and Redux. Collaborated closely with backend teams.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience.</span>
          </h2>
          <p className="text-text-secondary text-lg">
            My journey through the tech industry.
          </p>
        </motion.div>

        <div className="relative border-l border-white/10 ml-6 md:ml-0 md:pl-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2 }}
              className="mb-12 relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 items-center gap-8 group">
                {/* Desktop layout left side (Period) */}
                <div className="hidden md:block col-span-1 text-right">
                  <div className="text-primary font-mono text-sm font-semibold">
                    {exp.period}
                  </div>
                </div>

                {/* Center marker */}
                <div className="absolute md:relative left-0 md:left-auto top-0 md:top-auto -translate-x-[50%] md:translate-x-0 w-12 h-12 rounded-full glass border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all z-10 md:col-span-1 md:mx-auto">
                  <Briefcase className="w-5 h-5" />
                </div>

                {/* Right side content */}
                <div className="md:col-span-3 glass-card p-6 md:p-8 rounded-3xl group-hover:border-primary/30 transition-colors">
                  <div className="md:hidden text-primary font-mono text-xs font-semibold mb-2">
                    {exp.period}
                  </div>
                  <h3 className="font-space-grotesk text-2xl font-bold mb-1">
                    {exp.role}
                  </h3>
                  <div className="text-lg text-text-secondary font-medium mb-4">
                    {exp.company}
                  </div>
                  <p className="text-text-secondary/80 leading-relaxed text-sm md:text-base">
                    {exp.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
