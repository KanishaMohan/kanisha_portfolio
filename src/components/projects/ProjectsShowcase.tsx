"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { TracingBeam } from "@/components/ui/TracingBeam";
import { ShinyText } from "@/components/ui/TextAnimations";
import { cn } from "@/lib/utils";

const categories = ["All", "Full-Stack", "Frontend", "Backend"] as const;
type CategoryFilter = (typeof categories)[number];

function handle3DTiltMove(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  e.currentTarget.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  e.currentTarget.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function handle3DTiltLeave(e: MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function ProjectsShowcase() {
  const [selected, setSelected] = useState<CategoryFilter>("All");
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const filteredProjects: Project[] =
    selected === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selected);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setModalProject(null);
    }
    if (modalProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProject]);

  return (
    <div className="space-y-10">
      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#383D3D]/70 py-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#383D3D] bg-[#131718] p-1.5"
        >
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  active
                    ? "text-[#F2EFE8]"
                    : "text-[#F2EFE8]/60 hover:text-[#F2EFE8]"
                )}
              >
                {active && (
                  <m.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-[#FF4E26]/45 bg-[#FF4E26]/15"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#383D3D] bg-[#131718] px-3.5 py-1.5 font-mono text-xs text-[#F2EFE8]/70">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF29]" />
          {String(filteredProjects.length).padStart(2, "0")} CASE STUDIES
        </span>
      </div>

      {/* Scroll-Driven Tracing Beam Showcase */}
      <TracingBeam>
        <div className="space-y-16 sm:space-y-20">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              const numLabel = String(index + 1).padStart(2, "0");

              return (
                <m.article
                  layout
                  key={project.slug}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* 3D Tilted Preview Frame with Animated Border Beam */}
                  <div
                    className={cn(
                      "lg:col-span-7",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                    style={{ perspective: "1200px" }}
                  >
                    <div
                      onMouseMove={handle3DTiltMove}
                      onMouseLeave={handle3DTiltLeave}
                      onClick={() => setModalProject(project)}
                      className="group relative cursor-pointer overflow-hidden rounded-3xl p-[1.5px] transition-transform duration-300 ease-out will-change-transform"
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
                        className="pointer-events-none absolute -inset-[100%] opacity-45 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background:
                            "conic-gradient(from 0deg, transparent 0deg 260deg, #FF4E26 300deg, #C8FF29 340deg, transparent 360deg)",
                        }}
                      />

                      {/* Inner Card Surface */}
                      <div className="relative overflow-hidden rounded-[22px] bg-[#131718]">
                        {/* Cursor Spotlight */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 78, 38, 0.16), transparent 70%)",
                          }}
                        />

                        {/* Top Studio Chrome */}
                        <div className="flex items-center justify-between border-b border-[#383D3D]/80 bg-[#080A0A]/80 px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-[#FF4E26]">
                              {numLabel}
                            </span>
                            <span className="text-[#383D3D]">/</span>
                            <span className="font-mono text-[11px] text-[#F2EFE8]/65">
                              {project.role}
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1 rounded-lg border border-[#383D3D] bg-[#131718] px-2.5 py-1 font-mono text-[10px] text-[#F2EFE8]/80 transition-colors group-hover:border-[#FF4E26] group-hover:text-[#F2EFE8]">
                            <Maximize2 className="h-3 w-3" />
                            Inspect
                          </span>
                        </div>

                        {/* Image */}
                        {project.imageUrl && (
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080A0A]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0A]/70 via-transparent to-transparent" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Narrative & Architecture Specs */}
                  <div
                    className={cn(
                      "space-y-5 lg:col-span-5",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 font-mono text-[11px] font-semibold text-[#FF4E26]">
                        <FolderGit2 className="h-3 w-3" />
                        {project.category}
                      </span>

                      {project.slug === "directino-solutions-academy" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF29] px-2.5 py-1 font-mono text-[11px] font-bold text-[#080A0A]">
                          <Sparkles className="h-3 w-3" />
                          Gemini AI
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        <ShinyText text={project.title} />
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[#FF4E26] sm:text-sm">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#F2EFE8]/80 sm:text-base">
                      {project.summary}
                    </p>

                    <ul className="space-y-2 border-t border-[#383D3D]/70 pt-4 text-sm text-[#F2EFE8]/85">
                      {project.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF29]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-2.5 py-1 font-mono text-[11px] text-[#F2EFE8]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {project.liveUrl && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/20 transition-transform duration-200 hover:scale-[1.02]"
                        >
                          Open Live Demo
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#383D3D] bg-[#1C2223] px-4 py-2.5 text-sm font-medium text-[#F2EFE8] transition-colors hover:border-[#FF4E26]"
                      >
                        Full Case Study
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </AnimatePresence>
        </div>
      </TracingBeam>

      {/* Expanded Modal Overlay */}
      <AnimatePresence>
        {modalProject && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalProject(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            <div
              onClick={() => setModalProject(null)}
              className="fixed inset-0 z-50 grid place-items-center p-4"
            >
              <m.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#FF4E26]/45 bg-[#131718] p-6 shadow-2xl sm:p-8"
              >
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setModalProject(null)}
                  className="absolute right-4 top-4 z-10 rounded-xl border border-[#383D3D] bg-[#080A0A]/85 p-2 text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="space-y-5">
                  {modalProject.imageUrl && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#383D3D] bg-[#080A0A]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={modalProject.imageUrl}
                        alt={modalProject.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 font-mono text-xs text-[#FF4E26]">
                      {modalProject.category}
                    </span>
                    <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 text-xs text-[#F2EFE8]/80">
                      {modalProject.role}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-[#F2EFE8] sm:text-3xl">
                      {modalProject.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#FF4E26]">
                      {modalProject.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#F2EFE8]/80 sm:text-base">
                    {modalProject.summary}
                  </p>

                  <div className="space-y-2.5 border-t border-[#383D3D] pt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#C8FF29]">
                      Key Engineering Highlights
                    </p>
                    <ul className="space-y-2 text-sm text-[#F2EFE8]/85">
                      {modalProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4E26]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {modalProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-2.5 py-1 font-mono text-xs text-[#F2EFE8]/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#383D3D] pt-5">
                    {modalProject.liveUrl && (
                      <Link
                        href={modalProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25"
                      >
                        Open Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}

                    <Link
                      href={`/projects/${modalProject.slug}`}
                      onClick={() => setModalProject(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#383D3D] bg-[#1C2223] px-4 py-2.5 text-sm font-medium text-[#F2EFE8] hover:border-[#FF4E26]"
                    >
                      Full Case Study Page
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </m.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
