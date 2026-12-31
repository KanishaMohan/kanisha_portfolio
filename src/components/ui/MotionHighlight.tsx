"use client";

import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from "react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface MotionHighlightContextValue {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  layoutId: string;
  hover: boolean;
  highlightClassName?: string;
}

const MotionHighlightContext =
  createContext<MotionHighlightContextValue | null>(null);

interface MotionHighlightProps {
  children: ReactNode;
  className?: string;
  highlightClassName?: string;
  defaultValue?: string | null;
  hover?: boolean;
}

/**
 * Glides a shared Framer Motion highlight surface across child items
 * on hover or selection using layoutId + spring physics.
 */
export function MotionHighlight({
  children,
  className,
  highlightClassName,
  defaultValue = null,
  hover = true,
}: MotionHighlightProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultValue);
  const layoutId = useId();

  return (
    <MotionHighlightContext.Provider
      value={{ activeId, setActiveId, layoutId, hover, highlightClassName }}
    >
      <div
        onMouseLeave={() => {
          if (hover) setActiveId(defaultValue);
        }}
        className={className}
      >
        {children}
      </div>
    </MotionHighlightContext.Provider>
  );
}

interface MotionHighlightItemProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function MotionHighlightItem({
  id,
  children,
  className,
}: MotionHighlightItemProps) {
  const ctx = useContext(MotionHighlightContext);
  if (!ctx) {
    return <div className={className}>{children}</div>;
  }

  const isActive = ctx.activeId === id;

  return (
    <div
      onMouseEnter={() => {
        if (ctx.hover) ctx.setActiveId(id);
      }}
      onClick={() => {
        if (!ctx.hover) ctx.setActiveId(id);
      }}
      className={cn("relative", className)}
    >
      <AnimatePresence>
        {isActive && (
          <m.div
            layoutId={`motion-highlight-${ctx.layoutId}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1.5 z-0 rounded-3xl bg-gradient-to-br from-[#FF4E26]/20 via-[#FF4E26]/10 to-[#C8FF29]/10 border border-[#FF4E26]/40 shadow-[0_0_24px_rgba(255,78,38,0.16)]",
              ctx.highlightClassName
            )}
          />
        )}
      </AnimatePresence>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
