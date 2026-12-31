"use client";

import { useEffect, useId, useRef, useState } from "react";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: string | number;
  numSquares?: number;
  className?: string;
  maxOpacity?: number;
  duration?: number;
  repeatDelay?: number;
}

interface SquareItem {
  id: number;
  pos: [number, number];
}

/**
 * 0-Lag Magic UI-style AnimatedGridPattern.
 * Uses deterministic initial coordinates for SSR safety, then randomizes
 * square positions on animation cycle completion.
 */
export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 30,
  className,
  maxOpacity = 0.14,
  duration = 3,
  repeatDelay = 1,
}: AnimatedGridPatternProps) {
  const id = useId();
  const containerRef = useRef<SVGSVGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });
  const [squares, setSquares] = useState<SquareItem[]>(() =>
    Array.from({ length: numSquares }, (_, i) => ({
      id: i,
      pos: [(i * 3) % 18, (i * 2) % 10],
    }))
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions({
          width: entry.contentRect.width || 800,
          height: entry.contentRect.height || 500,
        });
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function updateSquarePosition(squareId: number) {
    const cols = Math.max(1, Math.floor(dimensions.width / width));
    const rows = Math.max(1, Math.floor(dimensions.height / height));
    setSquares((current) =>
      current.map((sq) =>
        sq.id === squareId
          ? {
              ...sq,
              pos: [
                Math.floor(Math.random() * cols),
                Math.floor(Math.random() * rows),
              ],
            }
          : sq
      )
    );
  }

  return (
    <svg
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-[#FF4E26]/30 stroke-[#F2EFE8]/[0.06]",
        className
      )}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(({ pos: [sqX, sqY], id: sqId }, index) => (
          <m.rect
            key={`${sqX}-${sqY}-${sqId}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, maxOpacity, 0] }}
            transition={{
              duration,
              repeat: Infinity,
              repeatDelay,
              delay: (index % 10) * 0.2,
              ease: "easeInOut",
            }}
            onAnimationComplete={() => updateSquarePosition(sqId)}
            width={width - 1}
            height={height - 1}
            x={sqX * width + 1}
            y={sqY * height + 1}
            fill={index % 4 === 0 ? "#C8FF29" : "#FF4E26"}
            strokeWidth="0"
          />
        ))}
      </svg>
    </svg>
  );
}
