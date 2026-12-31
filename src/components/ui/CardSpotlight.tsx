"use client";

import type { ReactNode } from "react";
import { m, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardSpotlightProps {
  children: ReactNode;
  radius?: number;
  color?: string;
  dotColor?: string;
  className?: string;
}

/**
 * 0-Lag Aceternity-inspired CardSpotlight.
 * Uses MotionValues + CSS radial dot-matrix mask so pointer tracking
 * runs without React re-renders or heavy WebGL shaders.
 */
export function CardSpotlight({
  children,
  radius = 280,
  color = "rgba(255, 78, 38, 0.16)",
  dotColor = "rgba(255, 78, 38, 0.45)",
  className,
}: CardSpotlightProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 80%)`;
  const dotMask = useMotionTemplate`radial-gradient(${radius * 0.75}px circle at ${mouseX}px ${mouseY}px, white, transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-2xl border border-[#383D3D] bg-[#131718] p-6 transition-colors duration-300 hover:border-[#FF4E26]/60",
        className
      )}
    >
      {/* Radial Glow */}
      <m.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
      />

      {/* Subtle Dot-Matrix Reveal Inside Spotlight */}
      <m.div
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
          maskImage: dotMask,
          WebkitMaskImage: dotMask,
        }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
