"use client";

import Image from "next/image";
import { Monitor } from "lucide-react";

export function ProjectPreview({
  name,
  previewImage,
  accent,
  gradient,
  demoUrl,
}: {
  name: string;
  previewImage: string;
  accent: string;
  gradient: string;
  demoUrl: string;
}) {
  const host = (() => {
    try {
      return new URL(demoUrl).hostname.replace(".vercel.app", "");
    } catch {
      return demoUrl;
    }
  })();

  return (
    <a
      href={demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 block overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-inner transition hover:border-cyan-500/30"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-slate-900/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/80" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        <span className="ml-2 truncate font-mono text-[10px] text-slate-500">{host}</span>
        <span className="ml-auto text-[10px] uppercase tracking-wider text-cyan-400/80">
          App UI
        </span>
      </div>

      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${gradient}`}>
        <Image
          src={previewImage}
          alt={`${name} platform preview`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40" />
      </div>

      <p className="flex items-center justify-center gap-1.5 px-3 py-2 text-center text-[10px] text-slate-500">
        <Monitor className="h-3 w-3" style={{ color: accent }} />
        In-app dashboard · click to open live demo
      </p>
    </a>
  );
}