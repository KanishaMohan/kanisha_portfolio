"use client";

import { useEffect, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * 0-Lag ReactBits-inspired BlurText reveal.
 * Animates each word with GPU opacity + y + subtle blur.
 */
export function BlurText({ text, className, delay = 0 }: BlurTextProps) {
  const words = text.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.26em]", className)}>
      {words.map((word, idx) => (
        <m.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.42,
            delay: delay + idx * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </m.span>
      ))}
    </span>
  );
}

interface FlipWordsProps {
  words: string[];
  duration?: number;
  className?: string;
}

/**
 * 0-Lag Aceternity-inspired FlipWords.
 * Continuously cycles highlighted phrases with smooth vertical morphing.
 */
export function FlipWords({
  words,
  duration = 2800,
  className,
}: FlipWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);

    return () => window.clearInterval(timer);
  }, [words.length, duration]);

  const currentWord = words[index] ?? words[0] ?? "";

  return (
    <span className={cn("relative inline-flex overflow-hidden align-bottom", className)}>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={currentWord}
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block will-change-transform"
        >
          {currentWord}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

interface ShinyTextProps {
  text: string;
  className?: string;
}

/**
 * 0-Lag ReactBits-inspired ShinyText.
 * Sweeps a luminous #FF4E26 / #C8FF29 highlight across key headings continuously.
 */
export function ShinyText({ text, className }: ShinyTextProps) {
  return (
    <m.span
      animate={{ backgroundPosition: ["200% 50%", "-200% 50%"] }}
      transition={{
        repeat: Infinity,
        duration: 4.5,
        ease: "linear",
      }}
      className={cn(
        "inline-block bg-clip-text text-transparent will-change-transform",
        className
      )}
      style={{
        backgroundImage:
          "linear-gradient(110deg, #F2EFE8 35%, #FF4E26 48%, #C8FF29 52%, #F2EFE8 65%)",
        backgroundSize: "250% 100%",
      }}
    >
      {text}
    </m.span>
  );
}
