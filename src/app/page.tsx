import { SpotlightHero } from "@/components/home/SpotlightHero";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { CardSwap } from "@/components/ui/CardSwap";
import { FeaturedProjectsPreview } from "@/components/home/FeaturedProjectsPreview";
import { StatsAndAITeaser } from "@/components/home/StatsAndAITeaser";

export default function HomePage() {
  return (
    <div className="space-y-14 pb-8">
      <SpotlightHero />
      <TechMarquee />
      <CardSwap />
      <StatsAndAITeaser />
      <FeaturedProjectsPreview />
    </div>
  );
}
