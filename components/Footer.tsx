"use client";

import { Github, Linkedin, Twitter, Dribbble } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-foreground/5 pt-16 md:pt-24 pb-8 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="font-space-grotesk text-2xl font-bold tracking-tighter mb-4">
              Premium<span className="text-primary">.</span>
            </div>
            <p className="text-text-secondary max-w-sm mb-6">
              Designing and building premium digital experiences for
              forward-thinking brands and individuals.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter, Dribbble].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-text-secondary hover:text-foreground hover:bg-foreground/10 transition-all hover-target"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-space-grotesk font-bold mb-4">Quick Links</h4>
            <ul className="space-y-3 text-text-secondary">
              {["About", "Experience", "Projects", "Services", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="hover:text-white transition-colors hover-target"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-space-grotesk font-bold mb-4">Legal</h4>
            <ul className="space-y-3 text-text-secondary">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-white transition-colors hover-target"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-foreground/5 text-sm text-text-secondary">
          <p>
            © {new Date().getFullYear()} Premium Portfolio. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Designed with <span className="text-primary">♥</span> By Sikanadar Maurya
          </p>
        </div>
      </div>
    </footer>
  );
}
