"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { profile } from "@/data/resume";

export function ContactSection() {
  const motionReady = useMotionReady();
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    { icon: Globe, label: "overdriveio.com", href: profile.website },
    { icon: MapPin, label: profile.location, href: undefined as string | undefined },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <motion.footer
        initial={whenMotionReady(motionReady, { opacity: 0 })}
        whileInView={motionReady ? { opacity: 1 } : undefined}
        viewport={{ once: true }}
        className="glass glow-ring rounded-3xl p-8 text-center md:p-12"
      >
        <h2 className="text-2xl font-semibold text-white md:text-3xl">
          Let&apos;s build something together
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-slate-500">
          Available for full-stack roles, contract builds, and product collaborations.
          Reach out — I respond quickly.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-4">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              {href ? (
                <a
                  href={href}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition hover:border-cyan-500/30 hover:text-cyan-200"
                >
                  <Icon size={16} />
                  {label}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300">
                  <Icon size={16} />
                  {label}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-10 font-mono text-xs text-slate-600">
          © 2026 {profile.name} · Crafted with Next.js on Vercel
        </p>
      </motion.footer>
    </section>
  );
}