"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import ScrollReveal from "./ScrollReveal";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <ScrollReveal className="text-center mb-16">
          <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold mb-4">
            Let&apos;s work <span className="text-gradient">together.</span>
          </h2>
          <p className="text-text-secondary text-lg">
            Have a project in mind? Let&apos;s discuss it.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          <ScrollReveal className="space-y-6 md:space-y-8">
            <div className="glass-card p-6 md:p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-space-grotesk text-xl font-bold mb-2">
                  Email
                </h3>
                <p className="text-text-secondary mb-2">
                  Drop me a line anytime.
                </p>
                <a
                  href="mailto:mauryamonti9984@gmail.com"
                  className="text-primary font-medium hover:underline hover-target break-all"
                >
                  mauryamonti9984@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-card p-6 md:p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-space-grotesk text-xl font-bold mb-2">
                  Location
                </h3>
                <p className="text-text-secondary">
                  India
                  <br />
                  Available for remote work worldwide.
                </p>
              </div>
            </div>

            <div className="glass-card p-6 md:p-8 rounded-3xl flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-space-grotesk text-xl font-bold mb-2">
                  Phone
                </h3>
                <p className="text-text-secondary mb-2">
                  Mon-Fri from 8am to 5pm.
                </p>
                <a
                  href="tel:+917706868545"
                  className="text-primary font-medium hover:underline hover-target whitespace-nowrap"
                >
                  +91 77068 68545
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="w-full">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-card p-6 sm:p-8 md:p-10 rounded-3xl flex flex-col gap-6 w-full"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-text-secondary"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register("name")}
                    className={`w-full bg-surface/50 border ${
                      errors.name ? "border-red-500" : "border-foreground/10"
                    } rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-text-secondary"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register("email")}
                    className={`w-full bg-surface/50 border ${
                      errors.email ? "border-red-500" : "border-foreground/10"
                    } rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-text-secondary"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register("message")}
                  className={`w-full bg-surface/50 border ${
                    errors.message ? "border-red-500" : "border-foreground/10"
                  } rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none`}
                  placeholder="Tell me about your project..."
                />
                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-70 hover-target mt-2"
              >
                {status === "loading" ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : status === "success" ? (
                  "Message Sent!"
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
