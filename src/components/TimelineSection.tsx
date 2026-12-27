"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { timeline } from "@/data/resume";
import { SectionHeader } from "./ResumeSection";
import { Route } from "lucide-react";

export function TimelineSection() {
  const motionReady = useMotionReady();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const animateIn = motionReady && inView;

  return (
    <section id="timeline" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Career arc"
        title="Multidisciplinary journey"
        subtitle="From design and entertainment to engineering — a timeline of adapting industries and building products."
        icon={Route}
      />

      <div ref={ref} className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/30 to-transparent md:left-1/2 md:block md:-translate-x-px" />

        <ul className="space-y-8">
          {timeline.map((item, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={item.year}
                initial={whenMotionReady(motionReady, { opacity: 0, x: left ? -20 : 20 })}
                animate={animateIn ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className={`relative flex ${left ? "md:justify-end" : "md:justify-start"}`}
              >
                <div
                  className={`glass w-full rounded-2xl p-5 md:w-[calc(50%-2rem)] ${
                    left ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <span className="font-mono text-2xl font-semibold text-cyan-400">
                    {item.year}
                  </span>
                  <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                </div>
                <span className="absolute left-4 top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-cyan-400 bg-[#070b14] md:left-1/2 md:block" />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}