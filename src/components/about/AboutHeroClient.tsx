"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, Code2, Cpu, Layers, MapPin, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CardSpotlight } from "@/components/ui/CardSpotlight";

const pillars = [
  {
    id: "ui-craft",
    icon: Code2,
    title: "Frontend & UI",
    detail:
      "Responsive interfaces built with React, Next.js, and Tailwind CSS.",
    accent: "text-[#FF4E26] border-[#FF4E26]/35 bg-[#FF4E26]/12",
  },
  {
    id: "fullstack-apis",
    icon: Layers,
    title: "Backend & APIs",
    detail:
      "Reliable Node.js servers, REST APIs, and MongoDB or MySQL databases.",
    accent: "text-[#F2EFE8] border-[#383D3D] bg-[#1C2223]",
  },
  {
    id: "applied-ai",
    icon: Cpu,
    title: "Applied AI",
    detail:
      "Smart assistants and automated workflows powered by Google Gemini.",
    accent: "text-[#C8FF29] border-[#C8FF29]/35 bg-[#C8FF29]/12",
  },
];

export function AboutHeroClient() {
  const { personal } = portfolioData;

  return (
    <section className="space-y-10 pt-4">
      {/* 2-Column Editorial Header + Interactive PixelatedCanvas Portrait */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4E26]/40 bg-[#FF4E26]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#FF4E26]">
              About Me
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#F2EFE8]/60">
              <MapPin className="h-3.5 w-3.5 text-[#C8FF29]" />
              {personal.location} · Freelance &amp; Product Builds
            </span>
          </m.div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-[#F2EFE8] sm:text-5xl sm:leading-[1.1]">
            <span className="sr-only">Hi, I&apos;m {personal.name}.</span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-3 gap-y-1">
              {[
                "Hi,",
                "I'm",
                ...personal.name
                  .split(" ")
                  .map((w, i, arr) => (i === arr.length - 1 ? `${w}.` : w)),
              ].map((word, index) => {
                const isName = index >= 2;
                return (
                  <span
                    key={`${word}-${index}`}
                    className="inline-block overflow-hidden pb-1"
                  >
                    <m.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.06 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={
                        isName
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

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="max-w-2xl space-y-3 text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base"
          >
            <p>
              A web developer and freelancer focused on building modern
              websites, scalable web applications, and practical AI-powered
              products. I enjoy turning complex ideas into clean, intuitive
              digital experiences that feel fast and reliable on every screen.
            </p>
            <p>
              Alongside independent client projects, I&apos;ve gained hands-on
              industry experience across frontend architecture, Node.js APIs,
              and software testing—giving me an eye for both visual polish and
              dependable functionality.
            </p>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <MagneticButton>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#FF4E26]/20 transition-all hover:shadow-[#FF4E26]/40"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <Link
              href="/hire-me"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-2.5 text-sm font-medium text-[#F2EFE8]/85 transition-colors hover:border-[#FF4E26]"
            >
              <Sparkles className="h-4 w-4 text-[#C8FF29]" />
              Work With Me
            </Link>
          </m.div>
        </div>

        {/* Right Column: Clean Seamless Pixel-Art Portrait (No Box, No Hover Animation) */}
        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/kanisha-pixel.jpg"
            alt={personal.name}
            className="w-full max-w-[360px] object-contain mix-blend-lighten select-none"
          />
        </m.div>
      </div>

      {/* 3-Card Interactive Engineering Pillars with Aceternity CardSpotlight */}
      <div className="grid gap-4 md:grid-cols-3">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isAcid = pillar.id === "applied-ai";
          const initialAnim =
            idx === 0
              ? { opacity: 0, x: -24 }
              : idx === 1
              ? { opacity: 0, scale: 0.92 }
              : { opacity: 0, x: 24 };

          return (
            <m.div
              key={pillar.id}
              initial={initialAnim}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.22 + idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="h-full will-change-transform"
            >
              <CardSpotlight
                color={
                  isAcid
                    ? "rgba(200, 255, 41, 0.14)"
                    : "rgba(255, 78, 38, 0.16)"
                }
                dotColor={
                  isAcid
                    ? "rgba(200, 255, 41, 0.45)"
                    : "rgba(255, 78, 38, 0.45)"
                }
                className={
                  isAcid
                    ? "h-full hover:border-[#C8FF29]/60"
                    : "h-full hover:border-[#FF4E26]/60"
                }
              >
                <m.span
                  whileHover={
                    idx === 0
                      ? { rotate: -10, scale: 1.08 }
                      : idx === 1
                      ? { y: -3, scale: 1.08 }
                      : { scale: 1.15, rotate: 8 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${pillar.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </m.span>
                <h2 className="mt-4 text-base font-bold text-[#F2EFE8]">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F2EFE8]/70 sm:text-sm">
                  {pillar.detail}
                </p>
              </CardSpotlight>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
