"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface FlexCarouselItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: LucideIcon;
  acid?: boolean;
  tags: string[];
}

interface FlexCarouselProps {
  items: FlexCarouselItem[];
  focusOnClick?: boolean;
  captions?: boolean;
}

/**
 * 0-Lag GPU-accelerated FlexCarousel inspired by ReactBits FlexCarousel.
 * Uses pure Framer Motion transforms (x, scale, rotateY, opacity) with
 * squeeze/bend perspective and drag/click focus—zero WebGL shader lag.
 */
export function FlexCarousel({
  items,
  focusOnClick = true,
  captions = true,
}: FlexCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const total = items.length;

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
            <Layers className="h-3.5 w-3.5" />
            Core Capabilities
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
            Engineering &amp; Design Craft
          </h2>
          <p className="max-w-xl text-xs text-[#F2EFE8]/65 sm:text-sm">
            Drag or select any card to explore how I architect interfaces,
            scalable APIs, and AI-powered web experiences.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous capability"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next capability"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#383D3D] bg-[#131718] text-[#F2EFE8]/80 transition-colors hover:border-[#FF4E26] hover:text-[#F2EFE8]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Perspective Flex Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ perspective: 1200 }}
        className="relative flex h-[370px] w-full cursor-grab items-center justify-center overflow-hidden rounded-3xl border border-[#383D3D]/80 bg-[#131718]/55 select-none active:cursor-grabbing sm:h-[400px]"
      >
        {/* Subtle ambient glow behind active card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#FF4E26]/12 blur-3xl"
        />

        {items.map((item, idx) => {
          let offset = idx - activeIndex;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const Icon = item.icon;

          // Squeeze + Bend + Tilt transforms (pure GPU)
          const x = offset * 240;
          const y = absOffset * 16;
          const scale = isCenter ? 1 : Math.max(0.76, 1 - absOffset * 0.16);
          const rotateY = offset * -18;
          const opacity = absOffset > 2 ? 0 : isCenter ? 1 : 0.62;
          const zIndex = 20 - absOffset;

          return (
            <m.article
              key={item.id}
              onClick={() => {
                if (focusOnClick && !isCenter) setActiveIndex(idx);
              }}
              animate={{ x, y, scale, rotateY, opacity }}
              transition={{ type: "spring", stiffness: 250, damping: 26 }}
              style={{ zIndex, transformStyle: "preserve-3d" }}
              className={cn(
                "absolute flex h-[290px] w-[270px] flex-col justify-between overflow-hidden rounded-2xl border bg-[#131718] p-6 shadow-2xl transition-colors sm:h-[310px] sm:w-[330px] will-change-transform",
                isCenter
                  ? item.acid
                    ? "border-[#C8FF29]/60 shadow-[#C8FF29]/10"
                    : "border-[#FF4E26]/70 shadow-[#FF4E26]/15"
                  : "cursor-pointer border-[#383D3D] hover:border-[#FF4E26]/45"
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                      item.acid
                        ? "border-[#C8FF29]/40 bg-[#C8FF29]/12 text-[#C8FF29]"
                        : "border-[#FF4E26]/40 bg-[#FF4E26]/12 text-[#FF4E26]"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  {isCenter && (
                    <Link
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition-transform hover:scale-105",
                        item.acid
                          ? "bg-[#C8FF29] text-[#080A0A]"
                          : "bg-[#FF4E26] text-[#080A0A]"
                      )}
                    >
                      {item.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {captions && (
                  <div className="space-y-1.5">
                    <p
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-wider",
                        item.acid ? "text-[#C8FF29]" : "text-[#FF4E26]"
                      )}
                    >
                      {item.subtitle}
                    </p>
                    <h3 className="text-lg font-bold text-[#F2EFE8]">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#F2EFE8]/75 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-[#383D3D]/70 pt-3">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-2 py-0.5 font-mono text-[10px] text-[#F2EFE8]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </m.article>
          );
        })}
      </div>
    </section>
  );
}

export const capabilityCarouselItems: FlexCarouselItem[] = [
  {
    id: "frontend-craft",
    title: "Custom Websites & UI Systems",
    subtitle: "01 · Frontend Engineering",
    description:
      "Responsive, 60fps interfaces built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.",
    href: "/hire-me",
    ctaLabel: "Work With Me",
    icon: Code2,
    tags: ["Next.js 16", "React", "Framer Motion"],
  },
  {
    id: "ai-integration",
    title: "AI-Powered Web Experiences",
    subtitle: "02 · Applied AI & RAG",
    description:
      "Streaming LLM assistants, prompt grounding, and automated content workflows powered by Google Gemini.",
    href: "/ai-lab",
    ctaLabel: "Open AI Lab",
    icon: Cpu,
    acid: true,
    tags: ["Gemini API", "Streaming", "RAG"],
  },
  {
    id: "fullstack-apis",
    title: "Full-Stack & REST Architecture",
    subtitle: "03 · Backend & Data",
    description:
      "Clean, scalable APIs and database schemas using Spring Boot, Node.js, MongoDB, and MySQL.",
    href: "/projects",
    ctaLabel: "View Builds",
    icon: Layers,
    tags: ["Spring Boot", "MongoDB", "MySQL"],
  },
  {
    id: "qa-performance",
    title: "Quality Assurance & UX Audits",
    subtitle: "04 · Testing & Polish",
    description:
      "Systematic Postman API testing and UI flow optimization—proven to cut user task time by ~20%.",
    href: "/about",
    ctaLabel: "My Process",
    icon: ShieldCheck,
    tags: ["Postman", "API Testing", "Figma"],
  },
];
