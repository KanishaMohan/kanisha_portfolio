import type { Metadata } from "next";
import { Layers } from "lucide-react";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Kanisha Mohan's featured full-stack, frontend, and backend projects including Directino Solutions, MedNxt, Arasan Electricals, and Bus Reservation System.",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10 pb-8">
      <section className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF4E26]/35 bg-[#FF4E26]/12 px-3 py-1 font-mono text-xs text-[#FF4E26]">
          <Layers className="h-3.5 w-3.5" />
          Portfolio Showcase
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#F2EFE8] sm:text-4xl">
          Projects &amp; Case Studies
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base">
          Filter by architecture layer or click any card to inspect the
          technical decisions, key features, and live demos.
        </p>
      </section>

      <ProjectsShowcase />
    </div>
  );
}
