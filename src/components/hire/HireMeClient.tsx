"use client";

import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { AnimatedGridPattern } from "@/components/ui/AnimatedGridPattern";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

type TrackKey = "product" | "fullstack" | "aiqa";

const engagementTracks: Record<
  TrackKey,
  {
    index: string;
    label: string;
    tagline: string;
    headline: string;
    description: string;
    deliverables: string[];
    adaptableTools: string[];
  }
> = {
  product: {
    index: "01",
    label: "Frontend & Product UI",
    tagline: "Interfaces people enjoy using",
    headline: "Turning Requirements into Clear, Responsive Experiences",
    description:
      "I translate product goals and user journeys into structured interfaces — focusing on clarity, accessibility, speed, and zero-friction navigation across desktop and mobile.",
    deliverables: [
      "Interactive prototypes & design systems before full implementation",
      "Modular, reusable component architecture built for easy scaling",
      "Smooth, lightweight motion that guides attention without slowing pages",
    ],
    adaptableTools: [
      "React & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Figma & Framer",
    ],
  },
  fullstack: {
    index: "02",
    label: "Custom Full-Stack & Domains",
    tagline: "Tailored to your business logic",
    headline: "Flexible Architecture Across Any Client Domain",
    description:
      "Every business has different workflows. Whether you need a custom portal, e-commerce engine, booking flow, or internal dashboard, I adapt to the stack and domain your project requires.",
    deliverables: [
      "Requirement discovery & data modeling aligned with real operations",
      "Secure REST APIs, authentication, role-based access & integrations",
      "Clean, maintainable backend logic across Node.js or Java ecosystems",
    ],
    adaptableTools: [
      "Node.js & Express",
      "REST APIs & JWT",
      "MongoDB & MySQL",
      "Java & Spring Boot",
      "Custom Integrations",
    ],
  },
  aiqa: {
    index: "03",
    label: "AI Workflows & Quality Assurance",
    tagline: "Smart automation, tested end-to-end",
    headline: "Practical AI Features Backed by Real Testing Discipline",
    description:
      "From embedding intelligent assistants and content automation to auditing APIs and UI edge cases, I make sure new features work reliably under real-world usage.",
    deliverables: [
      "Custom AI chatbots, document workflows & intelligent search tools",
      "Thorough API validation, edge-case testing & bug resolution",
      "Performance & usability audits so users complete tasks effortlessly",
    ],
    adaptableTools: [
      "Google Gemini & AI SDK",
      "RAG & Prompt Systems",
      "Postman API Testing",
      "Manual QA & Audits",
      "Git Workflows",
    ],
  },
};

const differentiators = [
  {
    index: "01",
    tag: "Requirement-First",
    title: "Understand Before Building",
    description:
      "I start by listening to your goals, users, and constraints — so every screen and API solves the actual business problem.",
    icon: Compass,
    accent: "#FF4E26",
  },
  {
    index: "02",
    tag: "Stack-Adaptable",
    title: "Not Locked to One Tool",
    description:
      "Need a new modern web app, an AI workflow, or support on an existing codebase? I ramp up quickly and deliver in the stack your team uses.",
    icon: Layers,
    accent: "#C8FF29",
  },
  {
    index: "03",
    tag: "Ownership & QA",
    title: "Tested, Clean & Dependable",
    description:
      "With hands-on software testing experience, I catch edge cases early and deliver polished work you can trust in production.",
    icon: Wrench,
    accent: "#FF4E26",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Architecture & Data Modeling",
    detail:
      "Translate business requirements into clean system boundaries, reusable component hierarchies, and scalable database schemas before coding.",
  },
  {
    step: "02",
    title: "Modular Code & API Design",
    detail:
      "Write type-safe, maintainable frontend and backend code with strict input validation, predictable state, and clean error handling.",
  },
  {
    step: "03",
    title: "Testing, Performance & Launch",
    detail:
      "Verify APIs in Postman, catch edge cases across devices, optimize load performance, and deploy production-ready builds.",
  },
];

export function HireMeClient() {
  const [selectedTrack, setSelectedTrack] = useState<TrackKey>("product");
  const [copied, setCopied] = useState(false);

  const activeTrack = engagementTracks[selectedTrack];
  const { personal } = portfolioData;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <div className="space-y-16 pb-12">
      {/* Open Editorial Hero with Ambient Grid */}
      <m.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden border-b border-[#383D3D]/80 pb-10 pt-2"
      >
        <AnimatedGridPattern
          numSquares={22}
          maxOpacity={0.09}
          duration={3.5}
          repeatDelay={1}
          className="inset-x-0 inset-y-[-25%] h-[170%] skew-y-6 text-[#C8FF29]/35 [mask-image:radial-gradient(420px_circle_at_right,white,transparent)]"
        />

        <div className="relative z-10 grid items-end gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8FF29]/35 bg-[#C8FF29]/10 px-3 py-1 font-mono text-[11px] text-[#C8FF29]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#C8FF29]" />
              Open for Hiring &amp; Client Builds · Remote / Worldwide
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-[#F2EFE8] sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
              Engineering Ideas Into{" "}
              <span className="text-[#FF4E26]">Real Products.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base">
              I partner with teams and clients to solve real product problems —
              adapting to your domain, designing intuitive interfaces, building
              reliable backends, and integrating practical AI.
            </p>
          </div>

          <div className="relative flex shrink-0 flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/25 transition-all hover:shadow-[#FF4E26]/45"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>

            <div className="relative">
              <AnimatePresence>
                {copied && (
                  <m.span
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.92 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#C8FF29]/50 bg-[#080A0A] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C8FF29] shadow-lg"
                  >
                    Email Copied!
                  </m.span>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => void copyEmail()}
                className="inline-flex items-center gap-2 rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-2.5 text-xs font-medium text-[#F2EFE8] transition-colors hover:border-[#FF4E26]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#C8FF29]" />
                ) : (
                  <Mail className="h-3.5 w-3.5 text-[#FF4E26]" />
                )}
                Email
              </button>
            </div>
          </div>
        </div>
      </m.section>

      {/* Interactive Split Capability Matrix (Box-Free Left Rail + Border-Beam Dossier) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
            How I Can Help
          </span>
          <h2 className="text-2xl font-bold text-[#F2EFE8]">
            Select a Focus Area
          </h2>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Rail: Hairline Editorial Index (No Boxes) */}
          <div className="flex flex-col justify-center border-b border-[#383D3D]/80 lg:col-span-5">
            {(Object.keys(engagementTracks) as TrackKey[]).map((key) => {
              const track = engagementTracks[key];
              const isActive = selectedTrack === key;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedTrack(key)}
                  className={cn(
                    "group relative flex w-full cursor-pointer flex-col gap-1.5 border-t border-[#383D3D]/80 py-6 pl-5 pr-3 text-left transition-colors duration-200",
                    isActive
                      ? "bg-[#131718]/45"
                      : "hover:bg-[#131718]/25"
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="hire-track-bar"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-full bg-[#FF4E26]"
                    />
                  )}

                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold tracking-wider",
                        isActive ? "text-[#FF4E26]" : "text-[#F2EFE8]/45"
                      )}
                    >
                      {track.index}
                    </span>
                    <ArrowRight
                      className={cn(
                        "h-4 w-4 transition-all duration-200",
                        isActive
                          ? "translate-x-0 text-[#FF4E26] opacity-100"
                          : "-translate-x-2 text-[#F2EFE8]/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      )}
                    />
                  </div>

                  <div>
                    <p
                      className={cn(
                        "text-lg font-bold transition-colors sm:text-xl",
                        isActive ? "text-[#F2EFE8]" : "text-[#F2EFE8]/65"
                      )}
                    >
                      {track.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#F2EFE8]/55">
                      {track.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Morphing Border-Beam Dossier */}
          <div className="relative overflow-hidden rounded-3xl p-[1.5px] lg:col-span-7">
            <m.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 9, ease: "linear" }}
              className="pointer-events-none absolute -inset-[100%] opacity-55"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg 260deg, #FF4E26 305deg, #C8FF29 340deg, transparent 360deg)",
              }}
            />

            <div className="relative flex h-full flex-col justify-between rounded-[22px] bg-[#131718] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <m.div
                  key={selectedTrack}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#C8FF29]">
                      {activeTrack.index} {"//"} {activeTrack.label}
                    </span>
                    <h3 className="text-xl font-bold text-[#F2EFE8] sm:text-2xl">
                      {activeTrack.headline}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#F2EFE8]/75">
                      {activeTrack.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-[#383D3D]/80 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#F2EFE8]/55">
                      What You Can Expect
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#F2EFE8]/85">
                      {activeTrack.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4E26]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 border-t border-[#383D3D]/80 pt-5">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C8FF29]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Core &amp; Adaptable Toolset
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeTrack.adaptableTools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-[#383D3D] bg-[#1C2223] px-3 py-1 font-mono text-xs text-[#F2EFE8]/85"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Me: Open Editorial Columns with Ambient Light-Sweep */}
      <section className="space-y-8">
        <div className="space-y-1">
          <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF29]">
            Why Choose Me
          </span>
          <h2 className="text-2xl font-bold text-[#F2EFE8]">
            Built for Real-World Collaboration
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <m.div
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative space-y-4 pt-5"
              >
                {/* Animated Top Hairline with Traveling Light Pulse */}
                <div className="relative h-[1px] w-full overflow-hidden bg-[#383D3D]/80">
                  <m.span
                    aria-hidden="true"
                    animate={{ x: ["-40%", "140%"] }}
                    transition={{
                      repeat: Infinity,
                      repeatDelay: 1.5,
                      duration: 2.2,
                      delay: idx * 0.6,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-y-0 w-1/3"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4"
                      style={{ color: item.accent }}
                    />
                    <span
                      className="font-mono text-[11px] uppercase tracking-wider"
                      style={{ color: item.accent }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#F2EFE8]/35">
                    {item.index}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#F2EFE8]">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#F2EFE8]/75">
                  {item.description}
                </p>
              </m.div>
            );
          })}
        </div>
      </section>

      {/* Open Senior-Level Engineering Pipeline with Continuous Signal Flow */}
      <section className="space-y-8 border-t border-[#383D3D]/80 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
              Engineering Workflow
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#F2EFE8]">
              From First Call to Production
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-[#C8FF29]">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#C8FF29]" />
            SENIOR DELIVERY STANDARD
          </span>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Continuous Flowing Signal Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[11px] hidden h-[1px] overflow-hidden bg-[#383D3D]/70 md:block"
          >
            <m.span
              animate={{ x: ["-30%", "130%"] }}
              transition={{
                repeat: Infinity,
                duration: 3.2,
                ease: "linear",
              }}
              className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-[#FF4E26] to-[#C8FF29]"
            />
          </div>

          {workflowSteps.map((step, idx) => (
            <m.div
              key={step.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.1 }}
              className="relative space-y-3"
            >
              {/* Animated Step Node */}
              <div className="flex items-center gap-3">
                <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#FF4E26]/60 bg-[#080A0A]">
                  <m.span
                    animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.4,
                      delay: idx * 0.5,
                      ease: "easeInOut",
                    }}
                    className="h-2 w-2 rounded-full bg-[#C8FF29]"
                  />
                </span>
                <span className="font-mono text-xs font-bold text-[#FF4E26]">
                  STEP {step.step}
                </span>
              </div>

              <h3 className="text-base font-bold text-[#F2EFE8] sm:text-lg">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#F2EFE8]/70">
                {step.detail}
              </p>
            </m.div>
          ))}
        </div>
      </section>

      {/* Open Bottom CTA Row (No Box) */}
      <section className="flex flex-wrap items-center justify-between gap-4 border-t border-[#383D3D]/80 pt-8">
        <div className="space-y-1">
          <p className="text-lg font-semibold text-[#F2EFE8]">
            Have a role or project requirement ready?
          </p>
          <p className="text-xs text-[#F2EFE8]/60 sm:text-sm">
            Test my AI assistant for quick Q&amp;A, or send your requirements
            directly.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-kani-ai"))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C8FF29] px-5 py-2.5 text-xs font-bold text-[#080A0A] transition-transform duration-200 hover:scale-[1.02] sm:text-sm"
          >
            <Sparkles className="h-4 w-4" />
            Ask AI Assistant
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#131718] px-5 py-2.5 text-xs font-semibold text-[#F2EFE8] transition-colors hover:border-[#FF4E26] sm:text-sm"
          >
            Send Requirements
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
