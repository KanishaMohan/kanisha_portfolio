"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ShinyText } from "@/components/ui/TextAnimations";

interface ProjectDetailClientProps {
  project: Project;
  prevProject?: Project;
  nextProject?: Project;
}

function handle3DTiltMove(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  e.currentTarget.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  e.currentTarget.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function handle3DTiltLeave(e: MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  return (
    <div className="space-y-14 pb-12">
      {/* Top Breadcrumb + Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#383D3D]/70 pb-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#F2EFE8]/70 transition-colors hover:text-[#FF4E26]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#383D3D] bg-[#131718] px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F2EFE8]/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF29]" />
          Case Study // {project.category}
        </span>
      </div>

      {/* Split Architectural Hero */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 font-mono text-xs text-[#FF4E26]">
              <FolderGit2 className="h-3.5 w-3.5" />
              {project.category}
            </span>
            <span className="rounded-full border border-[#383D3D] bg-[#131718] px-3 py-1 text-xs text-[#F2EFE8]/80">
              {project.role}
            </span>
            {project.slug === "directino-solutions-academy" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF29] px-3 py-1 font-mono text-xs font-bold text-[#080A0A]">
                <Sparkles className="h-3.5 w-3.5" />
                Google Gemini AI
              </span>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <ShinyText text={project.title} />
            </h1>
            <p className="mt-2 text-sm font-medium text-[#FF4E26] sm:text-base">
              {project.subtitle}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#F2EFE8]/80 sm:text-base">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <MagneticButton>
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25 transition-all hover:shadow-[#FF4E26]/45"
                >
                  Open Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            )}

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-kani-ai"))
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C8FF29]/45 bg-[#C8FF29]/12 px-4 py-2.5 text-sm font-semibold text-[#C8FF29] transition-colors hover:bg-[#C8FF29]/20"
            >
              <Sparkles className="h-4 w-4" />
              Ask AI about this project
            </button>
          </div>
        </m.div>

        {/* Right: 3D Border-Beam Studio Preview */}
        {project.imageUrl && (
          <m.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
            style={{ perspective: "1200px" }}
          >
            <div
              onMouseMove={handle3DTiltMove}
              onMouseLeave={handle3DTiltLeave}
              className="group relative overflow-hidden rounded-3xl p-[1.5px] transition-transform duration-300 ease-out will-change-transform"
              style={{
                transform:
                  "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
              }}
            >
              {/* Animated Border Beam Halo */}
              <m.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 7,
                  ease: "linear",
                }}
                className="pointer-events-none absolute -inset-[100%] opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg 260deg, #FF4E26 300deg, #C8FF29 340deg, transparent 360deg)",
                }}
              />

              <div className="relative overflow-hidden rounded-[22px] bg-[#131718]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 78, 38, 0.16), transparent 70%)",
                  }}
                />

                {/* Studio Chrome Bar */}
                <div className="flex items-center justify-between border-b border-[#383D3D]/80 bg-[#080A0A]/80 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF4E26]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#383D3D]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#383D3D]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#F2EFE8]/60">
                    {project.slug}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </m.div>
        )}
      </section>

      {/* Numbered Engineering Highlights & Sticky Stack Sidebar */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#383D3D]/80 pb-3">
            <h2 className="text-lg font-semibold text-[#F2EFE8] sm:text-xl">
              Key Contributions &amp; Engineering Highlights
            </h2>
            <span className="font-mono text-xs text-[#F2EFE8]/50">
              {String(project.highlights.length).padStart(2, "0")} POINTS
            </span>
          </div>

          <div className="space-y-3">
            {project.highlights.map((item, idx) => (
              <m.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex items-start gap-4 rounded-2xl border border-[#383D3D] bg-[#131718] p-5 transition-colors hover:border-[#FF4E26]/55"
              >
                <span className="mt-0.5 font-mono text-xs font-bold text-[#FF4E26]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="flex-1 text-sm leading-relaxed text-[#F2EFE8]/85 sm:text-base">
                  {item}
                </p>
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF29]/80" />
              </m.div>
            ))}
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
          <div className="rounded-2xl border border-[#383D3D] bg-[#131718] p-6">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#C8FF29]" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8FF29]">
                Tech Stack
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-3 py-1.5 font-mono text-xs text-[#F2EFE8]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#383D3D] bg-[#131718] p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF4E26]">
              Need a similar build?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F2EFE8]/75">
              Available for custom websites, full-stack web apps, and AI-powered
              tools.
            </p>
            <Link
              href="/hire-me"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4E26] px-4 py-2.5 text-sm font-bold text-[#080A0A] transition-transform duration-200 hover:scale-[1.02]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>

      {/* Prev / Next Case Study Navigation */}
      <nav
        aria-label="Project navigation"
        className="grid grid-cols-1 gap-4 border-t border-[#383D3D] pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-4 rounded-2xl border border-[#383D3D] bg-[#131718] p-5 transition-colors hover:border-[#FF4E26]/65"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[#F2EFE8]/60 transition-transform group-hover:-translate-x-1 group-hover:text-[#FF4E26]" />
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2EFE8]/50">
                Previous Case Study
              </p>
              <p className="truncate text-base font-semibold text-[#F2EFE8] group-hover:text-[#FF4E26]">
                {prevProject.title}
              </p>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-4 rounded-2xl border border-[#383D3D] bg-[#131718] p-5 text-right transition-colors hover:border-[#FF4E26]/65"
          >
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2EFE8]/50">
                Next Case Study
              </p>
              <p className="truncate text-base font-semibold text-[#F2EFE8] group-hover:text-[#FF4E26]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#F2EFE8]/60 transition-transform group-hover:translate-x-1 group-hover:text-[#FF4E26]" />
          </Link>
        )}
      </nav>
    </div>
  );
}
