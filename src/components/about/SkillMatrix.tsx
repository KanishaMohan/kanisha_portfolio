"use client";

import { useRef } from "react";
import { m } from "framer-motion";
import {
  Code2,
  Database,
  Layers,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AnimatedBeam } from "@/components/ui/AnimatedBeam";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  Frontend: Layers,
  Backend: Server,
  Databases: Database,
  "Tools & Design": Wrench,
  "Testing & AI": Sparkles,
};

export function SkillMatrix() {
  const containerRef = useRef<HTMLDivElement>(null);
  const frontendRef = useRef<HTMLDivElement>(null);
  const backendRef = useRef<HTMLDivElement>(null);
  const dbRef = useRef<HTMLDivElement>(null);
  const qaRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  return (
    <section className="space-y-12">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
          <Code2 className="h-3.5 w-3.5" />
          Technical Arsenal
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
          Skills &amp; Architecture Flow
        </h2>
        <p className="max-w-xl text-xs text-[#F2EFE8]/65 sm:text-sm">
          How my frontend, backend, database, and testing layers connect to
          ship complete web &amp; AI products.
        </p>
      </div>

      {/* Clean AnimatedBeam Stack Flow over Subtle AnimatedGridPattern */}
      <div
        ref={containerRef}
        className="relative flex min-h-[280px] w-full items-center justify-between overflow-hidden rounded-3xl border border-[#383D3D]/80 bg-[#0D1010] px-5 py-8 sm:px-10"
      >
        <AnimatedGridPattern
          numSquares={24}
          maxOpacity={0.09}
          duration={3.5}
          repeatDelay={0.9}
          className="inset-0 h-full w-full text-[#FF4E26]/35 [mask-image:radial-gradient(460px_circle_at_center,white,transparent)]"
        />

        {/* Left: Input Skill Nodes */}
        <div className="relative z-10 flex flex-col gap-5">
          <div ref={frontendRef} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#FF4E26]/65 bg-[#080A0A] text-[#FF4E26] shadow-[0_0_18px_rgba(255,78,38,0.22)]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="hidden font-mono text-xs font-medium text-[#F2EFE8] sm:inline">
              Next.js &amp; React
            </span>
          </div>

          <div ref={backendRef} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#383D3D] bg-[#080A0A] text-[#F2EFE8]">
              <Server className="h-4 w-4" />
            </span>
            <span className="hidden font-mono text-xs font-medium text-[#F2EFE8] sm:inline">
              Node.js &amp; REST
            </span>
          </div>

          <div ref={dbRef} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#383D3D] bg-[#080A0A] text-[#F2EFE8]">
              <Database className="h-4 w-4" />
            </span>
            <span className="hidden font-mono text-xs font-medium text-[#F2EFE8] sm:inline">
              MongoDB &amp; MySQL
            </span>
          </div>

          <div ref={qaRef} className="flex items-center gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#C8FF29]/55 bg-[#080A0A] text-[#C8FF29]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="hidden font-mono text-xs font-medium text-[#F2EFE8] sm:inline">
              Postman &amp; QA
            </span>
          </div>
        </div>

        {/* Center: Engineering Hub */}
        <div
          ref={hubRef}
          className="relative z-10 flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#FF4E26] bg-[#080A0A] shadow-[0_0_32px_rgba(255,78,38,0.35)] sm:h-20 sm:w-20"
        >
          <span className="font-mono text-sm font-bold text-[#FF4E26] sm:text-base">
            KM
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#F2EFE8]/60">
            Stack
          </span>
        </div>

        {/* Right: Output Product Node */}
        <div ref={outputRef} className="relative z-10 flex items-center gap-3">
          <span className="hidden text-right font-mono text-xs font-semibold text-[#C8FF29] sm:inline">
            Web &amp; AI Apps
          </span>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-[#C8FF29] bg-[#080A0A] text-[#C8FF29] shadow-[0_0_24px_rgba(200,255,41,0.3)]">
            <Rocket className="h-5 w-5" />
          </span>
        </div>

        {/* Animated Beams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={frontendRef}
          toRef={hubRef}
          curvature={-35}
          duration={2.8}
          gradientStartColor="#FF4E26"
          gradientStopColor="#ff7b57"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={backendRef}
          toRef={hubRef}
          curvature={-10}
          duration={2.8}
          delay={0.2}
          gradientStartColor="#FF4E26"
          gradientStopColor="#F2EFE8"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={dbRef}
          toRef={hubRef}
          curvature={10}
          duration={2.8}
          delay={0.4}
          gradientStartColor="#FF4E26"
          gradientStopColor="#F2EFE8"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={qaRef}
          toRef={hubRef}
          curvature={35}
          duration={2.8}
          delay={0.6}
          gradientStartColor="#C8FF29"
          gradientStopColor="#FF4E26"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={hubRef}
          toRef={outputRef}
          duration={2.8}
          delay={0.45}
          pathWidth={3}
          gradientStartColor="#FF4E26"
          gradientStopColor="#C8FF29"
        />
      </div>

      {/* Box-Free Hairline Editorial Skill Rows */}
      <div className="border-b border-[#383D3D]/80">
        {portfolioData.skills.map((group, idx) => {
          const Icon = CATEGORY_ICONS[group.category] ?? Code2;
          const isAI = group.category.includes("AI");

          return (
            <m.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group relative grid grid-cols-1 items-center gap-4 py-5 md:grid-cols-12"
            >
              {/* Animated Top Hairline with Subtle Sweep */}
              <div className="absolute inset-x-0 top-0 h-[1px] overflow-hidden bg-[#383D3D]/80">
                <m.span
                  aria-hidden="true"
                  animate={{ x: ["-40%", "140%"] }}
                  transition={{
                    repeat: Infinity,
                    repeatDelay: 2.2,
                    delay: idx * 0.45,
                    duration: 2.2,
                    ease: "easeInOut",
                  }}
                  className={cn(
                    "absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent to-transparent",
                    isAI ? "via-[#C8FF29]" : "via-[#FF4E26]"
                  )}
                />
              </div>

              <div className="flex items-center gap-3 md:col-span-4">
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isAI ? "text-[#C8FF29]" : "text-[#FF4E26]"
                  )}
                />
                <h3 className="text-base font-bold tracking-tight text-[#F2EFE8]">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-8">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={cn(
                      "rounded-lg border border-[#383D3D]/80 bg-[#131718] px-3 py-1 font-mono text-xs text-[#F2EFE8]/85 transition-colors",
                      isAI
                        ? "group-hover:border-[#C8FF29]/45"
                        : "group-hover:border-[#FF4E26]/45"
                    )}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
