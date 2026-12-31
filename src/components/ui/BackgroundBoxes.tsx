"use client";

import React, { useMemo } from "react";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";

const BOX_COLORS = [
  "rgba(255, 78, 38, 0.42)",
  "rgba(200, 255, 41, 0.35)",
  "rgba(255, 123, 87, 0.35)",
  "rgba(242, 239, 232, 0.18)",
];

/**
 * 0-Lag Aceternity-inspired Isometric BackgroundBoxes.
 * Uses a wide 38x16 tile grid with gentle skew so all 4 corners of wide
 * containers are completely covered.
 */
export const Boxes = React.memo(function Boxes({
  className,
}: {
  className?: string;
}) {
  const rows = useMemo(() => Array.from({ length: 38 }, (_, i) => i), []);
  const cols = useMemo(() => Array.from({ length: 16 }, (_, i) => i), []);

  return (
    <div
      style={{
        transform:
          "translate(-50%, -50%) skewX(-30deg) skewY(8deg) scale(1.1) translateZ(0)",
      }}
      className={cn("absolute left-1/2 top-1/2 z-0 flex", className)}
    >
      {rows.map((rowIdx) => (
        <div
          key={`row-${rowIdx}`}
          className="relative h-9 w-14 shrink-0 border-l border-[#383D3D]/65"
        >
          {cols.map((colIdx) => {
            const hoverColor =
              BOX_COLORS[(rowIdx * 3 + colIdx) % BOX_COLORS.length];
            return (
              <m.div
                key={`col-${rowIdx}-${colIdx}`}
                whileHover={{
                  backgroundColor: hoverColor,
                  transition: { duration: 0 },
                }}
                animate={{
                  transition: { duration: 1.5 },
                }}
                className="relative h-9 w-14 border-r border-t border-[#383D3D]/65"
              />
            );
          })}
        </div>
      ))}
    </div>
  );
});
