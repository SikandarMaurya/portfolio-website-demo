"use client";

import { motion } from "motion/react";
import { Code2, Layout, Smartphone } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "UI/UX Design",
    desc: "Creating beautiful, intuitive, and user-centric interfaces that engage and convert.",
  },
  {
    icon: Code2,
    title: "Frontend Dev",
    desc: "Building fast, scalable, and accessible web applications using modern technologies.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    desc: "Ensuring flawless experiences across all devices and screen sizes.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16"
        >
          <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold mb-4">
            Design driven by <span className="text-gradient">purpose.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl">
            I bridge the gap between design and engineering, crafting digital
            products that look beautiful and function flawlessly under the hood.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="font-space-grotesk text-xl font-bold mb-3">
                {service.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 lg:p-12"
          >
            <h3 className="font-space-grotesk text-3xl font-bold mb-6">
              My Journey
            </h3>
            <div className="space-y-6">
              <p className="text-text-secondary leading-relaxed">
                With over 5 years of experience in the digital realm, I&apos;ve
                had the privilege of working with startups and established
                enterprises alike, helping them translate their vision into
                reality.
              </p>
              <p className="text-text-secondary leading-relaxed">
                My approach is holistic: I believe great engineering empowers
                great design, and great design makes engineering invisible to
                the user.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-4xl font-bold text-gradient mb-2">5+</div>
                <div className="text-sm text-text-secondary font-medium">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-gradient-secondary mb-2">
                  50+
                </div>
                <div className="text-sm text-text-secondary font-medium">
                  Projects Delivered
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-8">
              <div className="glass-card rounded-3xl p-6 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="font-space-grotesk font-bold text-xl mb-1">
                    Frontend
                  </div>
                  <div className="text-xs text-text-secondary font-mono">
                    React, Vue, Next
                  </div>
                </div>
              </div>
              <div className="glass-card rounded-3xl p-6 aspect-square flex items-center justify-center bg-gradient-to-br from-primary/5 to-transparent">
                <div className="text-center">
                  <div className="font-space-grotesk font-bold text-xl mb-1">
                    Backend
                  </div>
                  <div className="text-xs text-text-secondary font-mono">
                    Node, Python
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="glass-card rounded-3xl p-6 aspect-square flex items-center justify-center bg-gradient-to-bl from-accent/5 to-transparent">
                <div className="text-center">
                  <div className="font-space-grotesk font-bold text-xl mb-1">
                    Design
                  </div>
                  <div className="text-xs text-text-secondary font-mono">
                    Figma, Sketch
                  </div>
                </div>
              </div>
              <div className="glass-card rounded-3xl p-6 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="font-space-grotesk font-bold text-xl mb-1">
                    Tools
                  </div>
                  <div className="text-xs text-text-secondary font-mono">
                    Git, Docker, AWS
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
