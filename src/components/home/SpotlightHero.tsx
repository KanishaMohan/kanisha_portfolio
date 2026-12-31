"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  m,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Sparkles, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WireframeSkillSphere } from "@/components/ui/WireframeSkillSphere";

const rotatingRoles = [
  "Web & UI Crafter",
  "Next.js & React Developer",
  "Full-Stack & AI Builder",
  "QA & API Specialist",
];

const headlineWords = [
  "Building",
  "Fast,",
  "Intelligent",
  "Web",
  "Experiences.",
];

export function SpotlightHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Cursor spotlight MotionValues (zero React re-renders)
  const mouseX = useMotionValue(360);
  const mouseY = useMotionValue(220);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(580px circle at ${smoothX}px ${smoothY}px, rgba(255, 78, 38, 0.14), rgba(200, 255, 41, 0.05) 45%, transparent 75%)`;

  function handleContainerMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      className="relative py-6 sm:py-12"
    >
      {/* Interactive ambient cursor spotlight */}
      <m.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute -inset-x-12 -inset-y-8 z-0 rounded-full blur-2xl"
      />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Kinetic Typography & CTAs */}
        <div className="space-y-6 lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8FF29]/35 bg-[#C8FF29]/10 px-3.5 py-1 text-xs font-semibold text-[#C8FF29]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF29] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF29]" />
            </span>
            {portfolioData.personal.availability}
          </m.div>

          {/* Name + Animated Rotating Role Pill */}
          <div className="flex flex-wrap items-center gap-2.5 text-sm sm:text-base">
            <span className="font-semibold text-[#F2EFE8]">
              {portfolioData.personal.name}
            </span>
            <span className="text-[#383D3D]">/</span>
            <div className="relative inline-flex h-7 min-w-[205px] items-center justify-center overflow-hidden rounded-full border border-[#FF4E26]/40 bg-[#FF4E26]/12 px-3.5 font-mono text-xs font-medium text-[#FF4E26]">
              <AnimatePresence mode="wait">
                <m.span
                  key={rotatingRoles[roleIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap"
                >
                  {rotatingRoles[roleIndex]}
                </m.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Masked Staggered Headline */}
          <h1 className="text-4xl font-bold tracking-tight text-[#F2EFE8] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            <span className="sr-only">
              Building Fast, Intelligent Web Experiences.
            </span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-3 gap-y-1">
              {headlineWords.map((word, index) => {
                const isHighlight =
                  word === "Intelligent" || word === "Experiences.";
                return (
                  <span key={word} className="inline-block overflow-hidden pb-1">
                    <m.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={
                        isHighlight
                          ? "inline-block bg-gradient-to-r from-[#FF4E26] via-[#ff7b57] to-[#C8FF29] bg-clip-text text-transparent"
                          : "inline-block"
                      }
                    >
                      {word}
                    </m.span>
                  </span>
                );
              })}
            </span>
          </h1>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="max-w-xl text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-lg"
          >
            {portfolioData.personal.tagline}
          </m.p>

          {/* Magnetic Action Buttons */}
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.48 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-3 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25 transition-all duration-200 hover:shadow-[#FF4E26]/45 active:scale-95"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-kani-ai"))}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C8FF29]/45 bg-[#C8FF29]/12 px-5 py-3 text-sm font-semibold text-[#C8FF29] transition-colors duration-200 hover:bg-[#C8FF29]/20"
              >
                <Sparkles className="h-4 w-4" />
                Ask My AI
              </button>
            </MagneticButton>

            <Link
              href="/hire-me"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-3 text-sm font-medium text-[#F2EFE8]/85 transition-colors hover:border-[#FF4E26]/60 hover:text-[#F2EFE8]"
            >
              <Briefcase className="h-4 w-4 text-[#FF4E26]" />
              Work With Me
            </Link>
          </m.div>
        </div>

        {/* Right Column: 0-Lag Wireframe Ball + Center Photo + Skill Dots */}
        <div className="flex items-center justify-center lg:col-span-5">
          <WireframeSkillSphere />
        </div>
      </div>
    </section>
  );
}
