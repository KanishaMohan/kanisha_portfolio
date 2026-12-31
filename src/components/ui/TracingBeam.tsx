"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TracingBeamProps {
  children: ReactNode;
  className?: string;
}

export function TracingBeam({ children, className }: TracingBeamProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setSvgHeight(el.offsetHeight);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 85%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  const y1 = useTransform(smoothProgress, [0, 0.85], [0, svgHeight]);
  const y2 = useTransform(
    smoothProgress,
    [0, 1],
    [0, Math.max(0, svgHeight - 180)]
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative mx-auto w-full", className)}
    >
      {/* Left Glowing Scroll Beam */}
      <div className="pointer-events-none absolute -left-2 top-2 hidden md:block lg:-left-6">
        <div className="ml-[11px] flex h-5 w-5 items-center justify-center rounded-full border border-[#FF4E26]/60 bg-[#080A0A] shadow-[0_0_16px_rgba(255,78,38,0.45)]">
          <span className="h-2 w-2 rounded-full bg-[#C8FF29]" />
        </div>

        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 24 ${svgHeight}`}
            width="24"
            height={svgHeight}
            className="block"
            aria-hidden="true"
          >
            <path
              d={`M 21 0 V ${svgHeight}`}
              fill="none"
              stroke="#383D3D"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <m.path
              d={`M 21 0 V ${svgHeight}`}
              fill="none"
              stroke="url(#tracing-beam-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <m.linearGradient
                id="tracing-beam-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="#C8FF29" stopOpacity="0" />
                <stop stopColor="#C8FF29" />
                <stop offset="0.45" stopColor="#FF4E26" />
                <stop offset="1" stopColor="#FF4E26" stopOpacity="0" />
              </m.linearGradient>
            </defs>
          </svg>
        )}
      </div>

      <div ref={contentRef} className="md:pl-8 lg:pl-10">
        {children}
      </div>
    </div>
  );
}
