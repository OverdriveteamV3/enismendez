"use client";

import { motion, useInView } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "@/data/resume";
import { SectionHeader } from "./ResumeSection";
import { Layers } from "lucide-react";
import { ProjectPreview } from "./ProjectPreview";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";

export function ProjectsSection() {
  const motionReady = useMotionReady();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const animateIn = motionReady && inView;
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Live work"
        title="Deployed project showcase"
        subtitle="Production apps on Vercel — click to explore interactive demos and shared previews."
        icon={Layers}
      />

      <div ref={ref} className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article
            key={project.name}
            initial={whenMotionReady(motionReady, { opacity: 0, y: 20 })}
            animate={animateIn ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1 }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 transition group-hover:opacity-90`}
            />
            <div className="relative flex h-full flex-col p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                    {project.description}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: hovered === i ? 45 : 0 }}
                  className="rounded-full border border-white/20 bg-black/20 p-2"
                >
                  <ArrowUpRight size={20} style={{ color: project.accent }} />
                </motion.div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-black/20 px-2 py-0.5 text-xs text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.share}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
                >
                  <ExternalLink size={16} />
                  Live demo
                </a>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 underline-offset-4 transition hover:text-cyan-300 hover:underline"
                >
                  Production URL
                </a>
              </div>

              <ProjectPreview
                name={project.name}
                previewImage={project.previewImage}
                demoUrl={project.share}
                accent={project.accent}
                gradient={project.gradient}
              />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}