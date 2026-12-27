"use client";

import { motion } from "framer-motion";
import { FileText, Maximize2, type LucideIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { whenMotionReady, useMotionReady } from "@/hooks/useMotionReady";
import { profile, summary, languages } from "@/data/resume";

const PdfViewer = dynamic(() => import("./PdfViewer"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[480px] items-center justify-center rounded-2xl border border-white/10 bg-slate-900/50 text-sm text-slate-500">
      Loading résumé…
    </div>
  ),
});

export function ResumeSection() {
  const motionReady = useMotionReady();
  const [tab, setTab] = useState<"interactive" | "pdf">("interactive");

  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Résumé"
        title="Automated professional profile"
        subtitle="Structured highlights synced with your official PDF — switch views anytime."
      />

      <div className="mb-6 flex gap-2 rounded-xl border border-white/10 bg-slate-900/40 p-1">
        {(
          [
            { id: "interactive" as const, label: "Interactive view" },
            { id: "pdf" as const, label: "Original PDF" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              tab === t.id
                ? "bg-cyan-500/20 text-cyan-200"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "interactive" ? (
        <motion.div
          initial={whenMotionReady(motionReady, { opacity: 0, y: 12 })}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-6 lg:grid-cols-[1fr_320px]"
        >
          <article className="glass rounded-2xl p-6 md:p-8">
            <h3 className="text-sm font-medium uppercase tracking-wider text-cyan-400/80">
              Professional summary
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
              {summary}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <InfoCard label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <InfoCard label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
              <InfoCard label="Location" value={profile.location} />
              <InfoCard label="Website" value="overdriveio.com" href={profile.website} />
            </div>
          </article>

          <aside className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-medium text-white">Languages</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <li
                    key={lang}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300"
                  >
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-medium text-white">Core focus</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li>Full-stack & SaaS delivery</li>
                <li>UI/UX & responsive design</li>
                <li>Cloud deploy on Vercel</li>
                <li>Supabase auth & data</li>
                <li>AI-assisted development</li>
              </ul>
            </div>
            <a
              href={profile.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex items-center justify-center gap-2 rounded-2xl p-4 text-sm text-cyan-300 transition hover:border-cyan-500/30"
            >
              <Maximize2 size={16} />
              Open PDF in new tab
            </a>
          </aside>
        </motion.div>
      ) : (
        <PdfViewer file={profile.pdfPath} />
      )}
    </section>
  );
}

function InfoCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm text-slate-200">{value}</p>
    </>
  );
  return href ? (
    <a
      href={href}
      className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition hover:border-cyan-500/25"
    >
      {inner}
    </a>
  ) : (
    <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">{inner}</div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  icon: Icon = FileText,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-violet-400/90">
        <Icon className="h-3.5 w-3.5" />
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-slate-500">{subtitle}</p>
    </div>
  );
}