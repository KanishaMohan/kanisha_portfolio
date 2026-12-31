"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { Award, ArrowRight, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function AchievementsSpotlight() {
  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[#C8FF29]">
          <Award className="h-3.5 w-3.5" />
          Beyond Code
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-[#F2EFE8] sm:text-3xl">
          Leadership, Athletics &amp; Certifications
        </h2>
      </div>

      {/* Asymmetric Spotlight + Interactive 01/02/03 Rows (distinct from boxes) */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Bold Athletic & Leadership Highlight */}
        <m.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-[#FF4E26]/35 bg-gradient-to-br from-[#FF4E26]/15 via-[#131718] to-[#080A0A] p-7 lg:col-span-5"
        >
          <m.div
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
            transition={{ duration: 0.4 }}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF4E26] text-[#080A0A] shadow-lg shadow-[#FF4E26]/25"
          >
            <Trophy className="h-6 w-6" />
          </m.div>

          <p className="mt-5 font-mono text-xs uppercase tracking-widest text-[#FF4E26]">
            Discipline &amp; Grit
          </p>
          <h3 className="mt-1.5 text-2xl font-bold text-[#F2EFE8]">
            National-Level Athlete &amp; Student Leader
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#F2EFE8]/70 sm:text-sm">
            The same focus and persistence that took me to national-level
            wrestling mats drives how I debug, ship, and refine web products.
          </p>
        </m.div>

        {/* Right: Interactive Numbered Achievement Strips */}
        <div className="divide-y divide-[#383D3D]/80 border-y border-[#383D3D]/80 lg:col-span-7">
          {portfolioData.achievements.map((achievement, idx) => (
            <m.div
              key={achievement}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ x: 8 }}
              className="group flex items-start gap-5 py-5 transition-colors hover:bg-[#131718]/40 sm:px-3 will-change-transform"
            >
              <span className="font-mono text-sm font-bold text-[#FF4E26] transition-colors group-hover:text-[#C8FF29]">
                0{idx + 1}
              </span>
              <p className="text-sm leading-relaxed text-[#F2EFE8]/85 group-hover:text-[#F2EFE8]">
                {achievement}
              </p>
            </m.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#383D3D] bg-[#131718] p-6">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[#F2EFE8]">
            Want to see what I&apos;ve built with these skills?
          </h3>
          <p className="text-sm text-[#F2EFE8]/60">
            Explore my full-stack, frontend, and backend projects next.
          </p>
        </div>

        <MagneticButton>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#FF4E26] px-5 py-2.5 text-sm font-bold text-[#080A0A] transition-all hover:shadow-[0_0_24px_rgba(255,78,38,0.4)]"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </MagneticButton>
      </div>
    </section>
  );
}
