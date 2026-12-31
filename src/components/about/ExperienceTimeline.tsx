"use client";

import { useRef } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

/**
 * Scroll-linked Editorial Ledger Timeline.
 * Uses clean hairline dividers instead of boxed cards so it contrasts
 * cleanly with the CardSpotlight pillars above.
 */
export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
          <Briefcase className="h-3.5 w-3.5" />
          Experience &amp; Education
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
          My Engineering Journey
        </h2>
      </div>

      <div ref={containerRef} className="relative pl-7 sm:pl-10">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-[#383D3D] sm:left-3.5"
        />
        {/* Animated scroll-linked progress line */}
        <m.div
          aria-hidden="true"
          style={{ scaleY, transformOrigin: "top" }}
          className="absolute bottom-2 left-2.5 top-2 w-0.5 rounded-full bg-gradient-to-b from-[#FF4E26] via-[#ff7b57] to-[#C8FF29] sm:left-3.5 will-change-transform"
        />

        <div className="divide-y divide-[#383D3D]/70 border-y border-[#383D3D]/70">
          {portfolioData.experience.map((exp, idx) => (
            <m.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative grid gap-4 py-7 transition-colors hover:bg-[#131718]/45 sm:grid-cols-12 sm:px-4"
            >
              {/* Animated Timeline node dot */}
              <m.span
                aria-hidden="true"
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: [0.6, 1.2, 1], opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FF4E26] bg-[#080A0A] shadow-[0_0_10px_rgba(255,78,38,0.5)] sm:-left-[33px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4E26]" />
              </m.span>

              {/* Left Meta Column */}
              <div className="space-y-1.5 sm:col-span-4">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FF4E26]">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.period}
                </p>
                <p className="text-sm font-semibold text-[#F2EFE8]">
                  {exp.company}
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-[#F2EFE8]/55">
                  <MapPin className="h-3 w-3 text-[#C8FF29]" />
                  {exp.location}
                </p>
              </div>

              {/* Right Details Column */}
              <div className="space-y-3 sm:col-span-8">
                <h3 className="text-lg font-bold text-[#F2EFE8] transition-colors group-hover:text-[#FF4E26]">
                  {exp.role}
                </h3>

                <ul className="space-y-1.5 text-sm leading-relaxed text-[#F2EFE8]/75">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4E26]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#383D3D] bg-[#131718] px-2 py-0.5 font-mono text-[11px] text-[#F2EFE8]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </m.article>
          ))}

          {/* Education Row */}
          <m.article
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="group relative grid gap-4 py-7 transition-colors hover:bg-[#131718]/45 sm:grid-cols-12 sm:px-4"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#C8FF29] bg-[#080A0A] sm:-left-[33px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF29]" />
            </span>

            <div className="space-y-1.5 sm:col-span-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C8FF29]">
                <Calendar className="h-3.5 w-3.5" />
                {portfolioData.education.period}
              </p>
              <p className="text-sm font-semibold text-[#F2EFE8]">
                {portfolioData.education.institution}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C8FF29]/35 bg-[#C8FF29]/10 text-[#C8FF29]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-bold text-[#F2EFE8]">
                  {portfolioData.education.degree}
                </h3>
              </div>

              <span className="rounded-full bg-[#C8FF29] px-3 py-0.5 font-mono text-xs font-bold text-[#080A0A]">
                {portfolioData.education.score}
              </span>
            </div>
          </m.article>
        </div>
      </div>
    </section>
  );
}
