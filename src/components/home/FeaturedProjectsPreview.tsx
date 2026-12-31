"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { portfolioData, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/**
 * 0-Lag Curved CircularGallery for Featured Projects on Home.
 * Features clean card content, subtle stage background motion, and
 * smooth layoutId expanding detail modal on click.
 */
export function FeaturedProjectsPreview() {
  const projects = portfolioData.projects.filter((p) => p.featured);
  const total = projects.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const dragStartX = useRef<number | null>(null);
  const modalId = useId();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setExpandedProject(null);
    }
    if (expandedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expandedProject]);

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragStartX.current = e.clientX;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (delta > 40) prev();
    else if (delta < -40) next();
  }

  return (
    <section className="space-y-6">
      {/* Clean Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF4E26]">
            <Layers className="h-3.5 w-3.5" />
            Selected Work
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
            Projects Built for Real Impact &amp; Scale
          </h2>
          <p className="max-w-xl text-xs leading-relaxed text-[#F2EFE8]/65 sm:text-sm">
            Selected full-stack platforms, healthcare interfaces, and
            interactive web applications engineered from concept to deployment.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#131718] px-3.5 py-2 text-xs font-semibold text-[#F2EFE8]/85 transition-colors hover:border-[#FF4E26] hover:text-[#FF4E26]"
          >
            All Projects
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Curved Circular Gallery Stage with Subtle Background Motion */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative flex h-[350px] w-full cursor-grab items-center justify-center overflow-hidden rounded-3xl border border-[#383D3D]/80 bg-[#080A0A] select-none active:cursor-grabbing sm:h-[380px]"
      >
        {/* 0-Lag Animated Background Aura */}
        <m.div
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          className="pointer-events-none absolute h-80 w-80 rounded-full bg-radial from-[#FF4E26]/20 via-[#C8FF29]/6 to-transparent blur-3xl will-change-transform"
        />

        {/* Slowly Rotating Dashed Orbital Guide */}
        <m.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          className="pointer-events-none absolute -bottom-[440px] h-[640px] w-[640px] rounded-full border border-dashed border-[#FF4E26]/25 sm:w-[780px] will-change-transform"
        />

        {/* Edge Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-20 bg-gradient-to-r from-[#080A0A] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-20 bg-gradient-to-l from-[#080A0A] to-transparent sm:w-28"
        />

        {projects.map((project, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          const x = offset * 225;
          const y = absOffset * absOffset * 20 - 6;
          const rotate = offset * 7;
          const scale = isCenter ? 1 : Math.max(0.78, 1 - absOffset * 0.13);
          const opacity = absOffset > 2 ? 0 : isCenter ? 1 : 0.6;
          const zIndex = 20 - absOffset;

          return (
            <m.article
              key={project.slug}
              layoutId={`home-card-${project.slug}-${modalId}`}
              onClick={() => {
                if (isCenter) {
                  setExpandedProject(project);
                } else {
                  setActiveIndex(idx);
                }
              }}
              animate={{ x, y, rotate, scale, opacity }}
              transition={{ type: "spring", stiffness: 250, damping: 26 }}
              style={{ zIndex }}
              className={cn(
                "group absolute w-[225px] cursor-pointer overflow-hidden rounded-2xl border bg-[#131718] shadow-2xl transition-colors sm:w-[265px] will-change-transform",
                isCenter
                  ? "border-[#FF4E26]/75 shadow-[0_20px_50px_rgba(255,78,38,0.18)]"
                  : "border-[#383D3D] hover:border-[#FF4E26]/45"
              )}
            >
              {/* Clean Project Visual with Subtle Bottom Blend */}
              {project.imageUrl && (
                <div className="relative aspect-video w-full overflow-hidden bg-[#080A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#131718] to-transparent" />
                </div>
              )}

              <div className="space-y-2 p-4 pt-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#FF4E26]">
                    {project.category}
                  </span>

                  {project.slug === "directino-solutions-academy" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF29] px-2 py-0.5 font-mono text-[9px] font-bold text-[#080A0A]">
                      <Sparkles className="h-2.5 w-2.5" />
                      AI
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#F2EFE8] transition-colors group-hover:text-[#FF4E26]">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#F2EFE8]/70">
                    {project.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#383D3D]/70 pt-2.5">
                  <span className="font-mono text-[9px] text-[#F2EFE8]/60">
                    {project.techStack.slice(0, 2).join(" · ")}
                  </span>
                  {isCenter && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#C8FF29]">
                      Inspect
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </div>
            </m.article>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2">
        {projects.map((p, idx) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Focus ${p.title}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              activeIndex === idx ? "w-7 bg-[#FF4E26]" : "w-2 bg-[#383D3D]"
            )}
          />
        ))}
      </div>

      {/* Expanding Detail Modal */}
      <AnimatePresence>
        {expandedProject && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpandedProject(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />

            <div
              onClick={() => setExpandedProject(null)}
              className="fixed inset-0 z-50 grid place-items-center p-4"
            >
              <m.div
                layoutId={`home-card-${expandedProject.slug}-${modalId}`}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#FF4E26]/50 bg-[#131718] p-6 shadow-2xl sm:p-8"
              >
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setExpandedProject(null)}
                  className="absolute right-4 top-4 z-10 rounded-xl border border-[#383D3D] bg-[#080A0A]/85 p-2 text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="space-y-5">
                  {expandedProject.imageUrl && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#383D3D] bg-[#080A0A]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={expandedProject.imageUrl}
                        alt={expandedProject.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 font-mono text-xs text-[#FF4E26]">
                      {expandedProject.category}
                    </span>
                    <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-3 py-1 text-xs text-[#F2EFE8]/80">
                      {expandedProject.role}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-[#F2EFE8] sm:text-3xl">
                      {expandedProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#FF4E26]">
                      {expandedProject.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#F2EFE8]/80 sm:text-base">
                    {expandedProject.summary}
                  </p>

                  <div className="space-y-2.5 border-t border-[#383D3D] pt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#C8FF29]">
                      Key Engineering Highlights
                    </p>
                    <ul className="space-y-2 text-sm text-[#F2EFE8]/85">
                      {expandedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4E26]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {expandedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-2.5 py-1 font-mono text-xs text-[#F2EFE8]/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#383D3D] pt-5">
                    {expandedProject.liveUrl && (
                      <Link
                        href={expandedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25"
                      >
                        Open Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}

                    <Link
                      href={`/projects/${expandedProject.slug}`}
                      onClick={() => setExpandedProject(null)}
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
    </section>
  );
}
