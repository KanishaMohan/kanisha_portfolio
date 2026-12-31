"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface CylinderItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  icon: LucideIcon;
  acid?: boolean;
  tags: string[];
}

const CYLINDER_ITEMS: CylinderItem[] = [
  {
    id: "frontend",
    title: "Custom Web Interfaces",
    subtitle: "01 · Frontend Craft",
    description:
      "Fluid 60fps interfaces built with Next.js App Router, React, TypeScript & Framer Motion.",
    href: "/hire-me",
    icon: Code2,
    tags: ["Next.js", "React", "Motion"],
  },
  {
    id: "ai-rag",
    title: "AI & RAG Integration",
    subtitle: "02 · Applied AI",
    description:
      "Streaming LLM assistants, prompt grounding, and Gemini-powered workflows.",
    href: "/ai-lab",
    icon: Sparkles,
    acid: true,
    tags: ["Gemini", "Streaming", "RAG"],
  },
  {
    id: "fullstack",
    title: "Full-Stack Architecture",
    subtitle: "03 · Backend & APIs",
    description:
      "Clean REST APIs, JWT auth, and layered services in Spring Boot & Node.js.",
    href: "/projects",
    icon: Layers,
    tags: ["Spring Boot", "Node.js", "REST"],
  },
  {
    id: "databases",
    title: "Data & Persistence",
    subtitle: "04 · Databases",
    description:
      "Structured relational schemas in MySQL and flexible document models in MongoDB.",
    href: "/projects",
    icon: Database,
    tags: ["MongoDB", "MySQL", "JPA"],
  },
  {
    id: "qa",
    title: "QA & API Testing",
    subtitle: "05 · Quality Edge",
    description:
      "Systematic Postman API testing & UI audits proven to cut task time by ~20%.",
    href: "/about",
    icon: ShieldCheck,
    acid: true,
    tags: ["Postman", "QA", "Audits"],
  },
  {
    id: "prototyping",
    title: "UI/UX Prototyping",
    subtitle: "06 · Design Systems",
    description:
      "Interactive Figma & Framer prototypes that accelerate requirement sign-off.",
    href: "/about",
    icon: Cpu,
    tags: ["Figma", "Framer", "Tailwind"],
  },
];

/**
 * 0-Lag 3D Cylinder CircularCarousel.
 * Uses requestAnimationFrame to mutate CSS transform directly on the cylinder ref
 * (zero React re-renders, 60fps), supporting drift autoplay, pause-on-hover,
 * and drag-to-spin with momentum.
 */
export function CircularCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cylinder = cylinderRef.current;
    if (!stage || !cylinder) return;

    let animId = 0;
    let angle = 0;
    let velocity = -0.18; // gentle left drift
    let isHovered = false;
    let isDragging = false;
    let lastX = 0;

    function tick() {
      if (!cylinder) return;

      if (!isDragging) {
        if (!isHovered) {
          angle += velocity;
          velocity = velocity * 0.96 + -0.18 * 0.04;
        } else {
          // Smoothly coast to a stop when hovered
          velocity *= 0.88;
          angle += velocity;
        }
      }

      cylinder.style.transform = `rotateX(-5deg) rotateY(${angle}deg)`;
      animId = requestAnimationFrame(tick);
    }

    function onPointerEnter() {
      isHovered = true;
    }

    function onPointerLeave() {
      isHovered = false;
      isDragging = false;
    }

    function onPointerDown(e: PointerEvent) {
      isDragging = true;
      lastX = e.clientX;
      stage?.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      velocity = dx * 0.28;
      angle += velocity;
    }

    function onPointerUp(e: PointerEvent) {
      isDragging = false;
      try {
        stage?.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    }

    stage.addEventListener("pointerenter", onPointerEnter);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      stage.removeEventListener("pointerenter", onPointerEnter);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const count = CYLINDER_ITEMS.length;
  const stepAngle = 360 / count;
  const cylinderRadius = 290;

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#FF4E26]">
          <Layers className="h-3.5 w-3.5" />
          Core Capabilities
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
          Engineering &amp; Design Craft
        </h2>
        <p className="max-w-xl text-xs text-[#F2EFE8]/65 sm:text-sm">
          Hover to pause, drag to spin the 3D cylinder, or select any capability
          to explore further.
        </p>
      </div>

      {/* 3D Cylinder Stage */}
      <div
        ref={stageRef}
        style={{ perspective: "2200px" }}
        className="relative flex h-[380px] w-full cursor-grab items-center justify-center overflow-hidden rounded-3xl border border-[#383D3D]/70 bg-[#080A0A] select-none active:cursor-grabbing sm:h-[420px]"
      >
        {/* Depth edge fades matching #080A0A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-[#080A0A] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-[#080A0A] to-transparent"
        />

        {/* Rotating 3D Cylinder */}
        <div
          ref={cylinderRef}
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(-5deg) rotateY(0deg)",
          }}
          className="relative flex h-[250px] w-[230px] items-center justify-center will-change-transform"
        >
          {CYLINDER_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const rotateY = idx * stepAngle;
            return (
              <div
                key={item.id}
                style={{
                  transform: `rotateY(${rotateY}deg) translateZ(${cylinderRadius}px)`,
                  backfaceVisibility: "visible",
                }}
                className={cn(
                  "absolute inset-0 flex flex-col justify-between rounded-xl border bg-[#131718]/95 p-5 shadow-2xl transition-colors",
                  item.acid
                    ? "border-[#C8FF29]/45 hover:border-[#C8FF29]"
                    : "border-[#383D3D] hover:border-[#FF4E26]"
                )}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-xl border",
                        item.acid
                          ? "border-[#C8FF29]/40 bg-[#C8FF29]/12 text-[#C8FF29]"
                          : "border-[#FF4E26]/40 bg-[#FF4E26]/12 text-[#FF4E26]"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <Link
                      href={item.href}
                      onPointerDown={(e) => e.stopPropagation()}
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-lg transition-transform hover:scale-110",
                        item.acid
                          ? "bg-[#C8FF29] text-[#080A0A]"
                          : "bg-[#FF4E26] text-[#080A0A]"
                      )}
                      aria-label={`Explore ${item.title}`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div>
                    <p
                      className={cn(
                        "font-mono text-[10px] uppercase tracking-wider",
                        item.acid ? "text-[#C8FF29]" : "text-[#FF4E26]"
                      )}
                    >
                      {item.subtitle}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-[#F2EFE8]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#F2EFE8]/70">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 border-t border-[#383D3D]/70 pt-2.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#383D3D] bg-[#1C2223] px-1.5 py-0.5 font-mono text-[9px] text-[#F2EFE8]/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
