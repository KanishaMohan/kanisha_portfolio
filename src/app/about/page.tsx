import type { Metadata } from "next";
import { AboutHeroClient } from "@/components/about/AboutHeroClient";
import { ExperienceTimeline } from "@/components/about/ExperienceTimeline";
import { SkillMatrix } from "@/components/about/SkillMatrix";
import { AchievementsSpotlight } from "@/components/about/AchievementsSpotlight";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Kanisha Mohan — Freelance Web & Full-Stack Developer specializing in Next.js, React, Node.js, UI motion, and AI integration.",
};

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-8">
      <AboutHeroClient />
      <ExperienceTimeline />
      <SkillMatrix />
      <AchievementsSpotlight />
    </div>
  );
}
