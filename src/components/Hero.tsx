"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { profile, stack } from "@/data/resume";

export function Hero() {
  const motionReady = useMotionReady();

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 md:px-6 md:pt-20">
      <motion.div
        initial={whenMotionReady(motionReady, { opacity: 0, y: 24 })}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass glow-ring relative overflow-hidden rounded-3xl p-8 md:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200">
              <Sparkles size={14} />
              Open to full-stack & product roles
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-400 md:text-xl">{profile.title}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 md:text-base">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
              >
                View live projects
              </a>
              <a
                href={profile.pdfPath}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-200"
              >
                <Download size={16} />
                Download PDF
              </a>
            </div>
          </div>

          <div className="relative hidden h-[280px] lg:block">
            <OrbitStack motionReady={motionReady} />
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#resume"
        initial={whenMotionReady(motionReady, { opacity: 0 })}
        animate={{ opacity: 1 }}
        transition={{ delay: motionReady ? 0.8 : 0 }}
        className="mx-auto mt-10 flex w-fit flex-col items-center gap-1 text-xs text-slate-500 transition hover:text-cyan-400"
      >
        <span>Explore resume</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.a>
    </section>
  );
}

function OrbitStack({ motionReady }: { motionReady: boolean }) {
  const items = stack.slice(0, 6);
  const radius = 105;
  const spin = motionReady ? { rotate: 360 } : { rotate: 0 };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        className="relative h-[220px] w-[220px] rounded-full border border-dashed border-white/10"
        animate={spin}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {items.map((item, i) => {
          const angle = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          return (
            <motion.div
              key={item.name}
              className="absolute left-1/2 top-1/2"
              style={{ x: x - 40, y: y - 14 }}
              animate={motionReady ? { rotate: -360 } : { rotate: 0 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <span className="whitespace-nowrap rounded-lg border border-white/10 bg-slate-900/90 px-2.5 py-1 text-[10px] font-medium text-cyan-200/90 shadow-lg">
                {item.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
      <div className="absolute text-center">
        <p className="font-mono text-xs text-slate-500">DEV STACK</p>
        <p className="mt-1 text-2xl font-semibold text-white">AI + Cloud</p>
      </div>
    </div>
  );
}