"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Orbit } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function CircularGallery() {
  const items = portfolioData.projects;
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF4E26]">
            <Orbit className="h-3.5 w-3.5" />
            Interactive UI Showcase
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
            Circular Project Gallery
          </h2>
          <p className="text-xs text-[#F2EFE8]/60 sm:text-sm">
            Drag, click any card, or use the controls to spin through my builds.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Circular Arc Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative flex h-[390px] w-full cursor-grab items-center justify-center overflow-hidden rounded-3xl border border-[#383D3D]/80 bg-[#131718]/65 select-none active:cursor-grabbing sm:h-[420px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[360px] h-[540px] w-[540px] rounded-full border border-dashed border-[#FF4E26]/25 sm:w-[680px]"
        />

        {items.map((project, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          const x = offset * 245;
          const y = absOffset * absOffset * 28;
          const rotate = offset * 10;
          const scale = isCenter ? 1 : Math.max(0.78, 1 - absOffset * 0.14);
          const opacity = absOffset > 2 ? 0 : isCenter ? 1 : 0.7;
          const zIndex = 20 - absOffset;

          return (
            <m.div
              key={project.slug}
              onClick={() => {
                if (!isCenter) setActiveIndex(idx);
              }}
              animate={{ x, y, rotate, scale, opacity }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{ zIndex }}
              className={cn(
                "absolute w-[260px] overflow-hidden rounded-2xl border bg-[#131718] shadow-2xl transition-colors sm:w-[310px] will-change-transform",
                isCenter
                  ? "border-[#FF4E26]/70 shadow-[#FF4E26]/15"
                  : "cursor-pointer border-[#383D3D] hover:border-[#FF4E26]/40"
              )}
            >
              {project.imageUrl && (
                <div className="relative h-40 w-full overflow-hidden bg-[#080A0A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-2.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#383D3D] bg-[#1C2223] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#FF4E26]">
                    {project.category}
                  </span>
                  {isCenter && (
                    <Link
                      href={`/projects/${project.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8FF29] hover:underline"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#F2EFE8]">
                    {project.title}
                  </h3>
                  <p className="line-clamp-1 text-xs text-[#F2EFE8]/60">
                    {project.subtitle}
                  </p>
                </div>
              </div>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
