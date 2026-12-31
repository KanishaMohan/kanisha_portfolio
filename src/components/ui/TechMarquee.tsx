"use client";

import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  tone: "rust" | "acid" | "sand";
}

const topRow: TechItem[] = [
  { name: "Next.js 16", tone: "rust" },
  { name: "React.js", tone: "rust" },
  { name: "TypeScript", tone: "sand" },
  { name: "Tailwind CSS", tone: "rust" },
  { name: "Framer Motion", tone: "rust" },
  { name: "Material UI", tone: "sand" },
  { name: "Figma & Framer", tone: "rust" },
  { name: "HTML5 & CSS3", tone: "sand" },
];

const bottomRow: TechItem[] = [
  { name: "Google Gemini AI", tone: "acid" },
  { name: "Node.js & Express", tone: "rust" },
  { name: "Next.js API Routes", tone: "sand" },
  { name: "REST APIs & JWT", tone: "rust" },
  { name: "MongoDB", tone: "sand" },
  { name: "MySQL", tone: "sand" },
  { name: "Postman API Testing", tone: "acid" },
  { name: "Git & GitHub", tone: "sand" },
];

function MarqueePill({ item }: { item: TechItem }) {
  return (
    <div className="group flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#383D3D] bg-[#131718]/90 px-4 py-2 font-mono text-xs font-medium text-[#F2EFE8]/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF4E26] hover:bg-[#1C2223] hover:text-[#F2EFE8] hover:shadow-[0_0_18px_rgba(255,78,38,0.2)]">
      <span
        className={cn(
          "h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125",
          item.tone === "rust" &&
            "bg-[#FF4E26] shadow-[0_0_8px_rgba(255,78,38,0.8)]",
          item.tone === "acid" &&
            "bg-[#C8FF29] shadow-[0_0_8px_rgba(200,255,41,0.8)]",
          item.tone === "sand" && "bg-[#F2EFE8]/80"
        )}
      />
      <span>{item.name}</span>
    </div>
  );
}

/**
 * 0-Lag Dual Counter-Scrolling Tech Marquee.
 * Uses GPU-only translate3d CSS animations and pauses smoothly on hover.
 */
export function TechMarquee() {
  return (
    <section
      aria-label="Core Technologies"
      className="relative w-full space-y-3.5 overflow-hidden border-y border-[#383D3D]/70 bg-[#131718]/35 py-6"
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#080A0A] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#080A0A] to-transparent" />

      {/* Top Row: Scrolls Left */}
      <div className="marquee-track overflow-hidden">
        <div className="animate-marquee-left flex w-max gap-4 will-change-transform">
          {[...topRow, ...topRow].map((item, idx) => (
            <MarqueePill key={`top-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Bottom Row: Scrolls Right */}
      <div className="marquee-track overflow-hidden">
        <div className="animate-marquee-right flex w-max gap-4 will-change-transform">
          {[...bottomRow, ...bottomRow].map((item, idx) => (
            <MarqueePill key={`bot-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
