"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { stack } from "@/data/resume";
import { SectionHeader } from "./ResumeSection";
import { Cpu } from "lucide-react";

export function SkillsSection() {
  const motionReady = useMotionReady();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const animateBars = motionReady && inView;

  const categories = Array.from(new Set(stack.map((s) => s.category)));

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Capabilities"
        title="Skills at a glance"
        subtitle="Animated proficiency map across your development stack and creative tooling."
        icon={Cpu}
      />

      <div ref={ref} className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6 md:p-8">
          {stack.map((skill, i) => (
            <div key={skill.name} className="mb-5 last:mb-0">
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-slate-200">{skill.name}</span>
                <span className="font-mono text-xs text-cyan-400/80">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                  initial={whenMotionReady(motionReady, { width: 0 })}
                  animate={animateBars ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.06 }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat}
              initial={whenMotionReady(motionReady, { opacity: 0, scale: 0.96 })}
              animate={animateBars ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + ci * 0.08 }}
              className="glass rounded-2xl p-5"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-violet-300/80">
                {cat}
              </p>
              <ul className="mt-3 space-y-1.5">
                {stack
                  .filter((s) => s.category === cat)
                  .map((s) => (
                    <li key={s.name} className="text-sm text-slate-400">
                      {s.name}
                    </li>
                  ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={whenMotionReady(motionReady, { opacity: 0 })}
            animate={animateBars ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="glass col-span-full rounded-2xl p-6 sm:col-span-2"
          >
            <p className="text-sm font-medium text-white">What employers see</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              End-to-end delivery: design → build → deploy → iterate. Comfortable with
              AI-assisted workflows, production hosting on Vercel, and data layers on
              Supabase — with version control and collaboration on GitHub.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}