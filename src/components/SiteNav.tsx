"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";

const links = [
  { href: "#resume", label: "Resume" },
  { href: "#skills", label: "Skills" },
  { href: "#timeline", label: "Journey" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const motionReady = useMotionReady();
  const [open, setOpen] = useState(false);

  return (
  <header className="sticky top-0 z-50 border-b border-white/5 bg-[#070b14]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <a href="#" className="font-mono text-sm tracking-widest text-cyan-300/90">
          EM<span className="text-white/40">·</span>2027
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-400 transition hover:text-cyan-300"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <motion.nav
          initial={whenMotionReady(motionReady, { opacity: 0, y: -8 })}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/5 px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-slate-300"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.nav>
      )}
    </header>
  );
}