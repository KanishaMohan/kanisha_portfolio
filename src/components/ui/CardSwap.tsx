"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SwapCardItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  cta: string;
  icon: LucideIcon;
  acid?: boolean;
  tags: string[];
}

const SWAP_CARDS: SwapCardItem[] = [
  {
    id: "frontend",
    title: "Custom Websites & UI Systems",
    subtitle: "01 · Frontend Engineering",
    description:
      "Smooth, responsive interfaces built with Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion.",
    href: "/hire-me",
    cta: "Work With Me",
    icon: Code2,
    tags: ["Next.js 16", "React", "Framer Motion"],
  },
  {
    id: "ai-rag",
    title: "AI & RAG Experiences",
    subtitle: "02 · Applied AI",
    description:
      "Streaming LLM assistants, prompt grounding, and automated workflows powered by Google Gemini.",
    href: "#open-ai",
    cta: "Ask AI",
    icon: Cpu,
    acid: true,
    tags: ["Gemini API", "Streaming", "RAG"],
  },
  {
    id: "fullstack",
    title: "Full-Stack & REST APIs",
    subtitle: "03 · Backend & Data",
    description:
      "Clean, scalable APIs and database schemas built with Node.js, Next.js API Routes, MongoDB, and MySQL.",
    href: "/projects",
    cta: "View Builds",
    icon: Layers,
    tags: ["Node.js", "MongoDB", "MySQL"],
  },
  {
    id: "qa",
    title: "QA & Performance Audits",
    subtitle: "04 · Quality Edge",
    description:
      "Systematic Postman API testing and UI flow optimization—proven to reduce user task time by ~20%.",
    href: "/about",
    cta: "My Process",
    icon: ShieldCheck,
    acid: true,
    tags: ["Postman", "API Testing", "Figma"],
  },
];

/**
 * 0-Lag ReactBits-inspired CardSwap Deck.
 * Features diagonal 3D stacking, skew, hoverSpread, autoplay with pauseOnHover,
 * click-to-swap, and swipe/drag support using pure GPU transforms.
 */
export function CardSwap() {
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]);
  const [isHovered, setIsHovered] = useState(false);

  function swapNext() {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  }

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
    }, 3800);
    return () => clearInterval(timer);
  }, [isHovered]);

  const frontCard = SWAP_CARDS[order[0]];

  return (
    <section className="rounded-3xl border border-[#383D3D]/80 bg-[#131718]/50 p-6 sm:p-10">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Active Card Info & Controls */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF4E26]">
              <Layers className="h-3.5 w-3.5" />
              Core Capabilities
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
              Engineering &amp; Design Craft
            </h2>
            <p className="text-sm leading-relaxed text-[#F2EFE8]/70">
              From responsive React &amp; Next.js interfaces to Node.js
              APIs and Gemini AI workflows, I build fast, production-ready
              digital products.
            </p>
          </div>

          {/* Active Card Quick Readout */}
          <div className="rounded-2xl border border-[#383D3D] bg-[#080A0A]/80 p-4">
            <p
              className={cn(
                "font-mono text-[11px] uppercase tracking-wider",
                frontCard.acid ? "text-[#C8FF29]" : "text-[#FF4E26]"
              )}
            >
              {frontCard.subtitle}
            </p>
            <p className="mt-1 text-base font-bold text-[#F2EFE8]">
              {frontCard.title}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={swapNext}
              className="group inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-4 py-2.5 text-xs font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/20 transition-all hover:shadow-[#FF4E26]/40 active:scale-95"
            >
              Next Capability
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* Step Dots */}
            <div className="flex items-center gap-1.5">
              {SWAP_CARDS.map((card, i) => (
                <span
                  key={card.id}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    order[0] === i
                      ? "w-6 bg-[#FF4E26]"
                      : "w-2 bg-[#383D3D]"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 3D Stacked CardSwap Deck */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative flex h-[340px] items-center justify-center overflow-hidden px-4 sm:h-[360px] sm:overflow-visible sm:px-0 lg:col-span-7"
        >
          <div className="relative h-[260px] w-full max-w-[280px] sm:max-w-[380px]">
            {order.map((cardIdx, stackPos) => {
              const card = SWAP_CARDS[cardIdx];
              const Icon = card.icon;
              const isFront = stackPos === 0;

              // Diagonal stack offsets + hoverSpread
              const spreadFactor = isHovered ? 1.18 : 1;
              const x = stackPos * 22 * spreadFactor - 24;
              const y = -stackPos * 22 * spreadFactor + 26;
              const scale = 1 - stackPos * 0.055;
              const opacity = 1 - stackPos * 0.16;
              const zIndex = SWAP_CARDS.length - stackPos;

              return (
                <m.div
                  key={card.id}
                  onClick={() => {
                    if (isFront) swapNext();
                  }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 55) swapNext();
                  }}
                  animate={{
                    x,
                    y,
                    scale,
                    opacity,
                    skewY: isFront ? -2 : -4,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                  }}
                  style={{ zIndex }}
                  className={cn(
                    "absolute inset-0 flex cursor-pointer flex-col justify-between rounded-2xl border bg-[#131718] p-6 shadow-2xl select-none will-change-transform",
                    isFront
                      ? card.acid
                        ? "border-[#C8FF29]/65 shadow-[0_20px_50px_rgba(200,255,41,0.12)]"
                        : "border-[#FF4E26]/70 shadow-[0_20px_50px_rgba(255,78,38,0.18)]"
                      : "border-[#383D3D]"
                  )}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 items-center justify-center rounded-xl border",
                          card.acid
                            ? "border-[#C8FF29]/40 bg-[#C8FF29]/12 text-[#C8FF29]"
                            : "border-[#FF4E26]/40 bg-[#FF4E26]/12 text-[#FF4E26]"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      {card.href === "#open-ai" ? (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.dispatchEvent(new CustomEvent("open-kani-ai"));
                          }}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition-transform hover:scale-105",
                            card.acid
                              ? "bg-[#C8FF29] text-[#080A0A]"
                              : "bg-[#FF4E26] text-[#080A0A]"
                          )}
                        >
                          {card.cta}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      ) : (
                        <Link
                          href={card.href}
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => e.stopPropagation()}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition-transform hover:scale-105",
                            card.acid
                              ? "bg-[#C8FF29] text-[#080A0A]"
                              : "bg-[#FF4E26] text-[#080A0A]"
                          )}
                        >
                          {card.cta}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>

                    <div>
                      <p
                        className={cn(
                          "font-mono text-[11px] uppercase tracking-wider",
                          card.acid ? "text-[#C8FF29]" : "text-[#FF4E26]"
                        )}
                      >
                        {card.subtitle}
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold text-[#F2EFE8]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F2EFE8]/75 sm:text-sm">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[#383D3D]/70 pt-3">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-2.5 py-0.5 font-mono text-[10px] text-[#F2EFE8]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
