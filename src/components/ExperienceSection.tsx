"use client";

import { motion, useInView } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useRef } from "react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { education, experience } from "@/data/resume";
import { SectionHeader } from "./ResumeSection";

export function ExperienceSection() {
  const motionReady = useMotionReady();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const animateIn = motionReady && inView;

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Track record"
        title="Experience & education"
        subtitle="Leadership across entertainment, operations, trades, and software engineering."
        icon={Briefcase}
      />

      <div ref={ref} className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <ul className="space-y-4">
          {experience.map((job, i) => (
            <motion.li
              key={`${job.company}-${job.period}`}
              initial={whenMotionReady(motionReady, { opacity: 0, x: -12 })}
              animate={animateIn ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.06 }}
              className="glass rounded-2xl p-5 md:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium text-white">{job.role}</h3>
                <span className="font-mono text-xs text-cyan-400/90">{job.period}</span>
              </div>
              <p className="text-sm text-violet-300/80">
                {job.company} · {job.location}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-400">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>

        <aside>
          <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
            Education
          </h3>
          <ul className="space-y-4">
            {education.map((edu) => (
              <li key={edu.school} className="glass rounded-xl p-4">
                <p className="font-medium text-slate-200">{edu.degree}</p>
                <p className="text-sm text-slate-500">{edu.school}</p>
                <p className="mt-1 font-mono text-xs text-slate-600">
                  {edu.period} · {edu.location}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}