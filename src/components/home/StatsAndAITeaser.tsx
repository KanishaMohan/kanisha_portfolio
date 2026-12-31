"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView } from "framer-motion";
import { ArrowRight, Bot, Briefcase, Layers, Medal, Sparkles, Terminal, Zap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(
    target !== null ? `0${suffix}` : value
  );

  useEffect(() => {
    if (!inView || target === null || hasAnimated.current) return;
    hasAnimated.current = true;

    const endValue = target;
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(endValue * eased);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, suffix]);

  return <span ref={ref}>{target !== null ? display : value}</span>;
}

const AI_PREVIEW_SAMPLES = [
  {
    prompt: "What can Kanisha build for my business?",
    reply:
      "Custom Next.js & React websites, Node.js REST APIs, and Gemini AI workflows—engineered for speed and reliability.",
  },
  {
    prompt: "Tell me about Directino Solutions AI Studio.",
    reply:
      "Built an AI Course Studio using Google Gemini that turns PDFs into structured lessons, quizzes & flashcards.",
  },
];

function LiveAIPreviewTerminal() {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const sample = AI_PREVIEW_SAMPLES[sampleIdx];

  useEffect(() => {
    const typeInterval = setInterval(() => {
      setCharCount((prev) => {
        if (prev < sample.reply.length) return prev + 2;
        return prev;
      });
    }, 28);

    const switchTimeout = setTimeout(() => {
      setCharCount(0);
      setSampleIdx((i) => (i + 1) % AI_PREVIEW_SAMPLES.length);
    }, 5200);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(switchTimeout);
    };
  }, [sample.reply.length, sampleIdx]);

  return (
    <div className="rounded-2xl border border-[#383D3D] bg-[#080A0A]/90 p-4 font-mono text-xs shadow-inner">
      <div className="flex items-center justify-between border-b border-[#383D3D]/70 pb-2.5">
        <div className="flex items-center gap-2 text-[#F2EFE8]/60">
          <Terminal className="h-3.5 w-3.5 text-[#C8FF29]" />
          <span>ai-lab.stream</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] text-[#C8FF29]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF29] animate-pulse" />
          READY
        </span>
      </div>

      <div className="mt-3 space-y-2.5">
        <div className="rounded-xl border border-[#383D3D]/80 bg-[#131718] px-3 py-2 text-[#F2EFE8]/90">
          <span className="mr-1.5 text-[#FF4E26]">&gt;</span>
          {sample.prompt}
        </div>

        <div className="min-h-[54px] px-1 leading-relaxed text-[#F2EFE8]/75">
          <span className="mr-1.5 font-semibold text-[#C8FF29]">AI:</span>
          {sample.reply.slice(0, charCount)}
          <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-[#C8FF29] align-middle" />
        </div>
      </div>
    </div>
  );
}

function CardNeuralWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let phase = 0;
    let w = canvas.offsetWidth || 600;
    let h = canvas.offsetHeight || 280;

    function resize() {
      if (!canvas || !ctx) return;
      w = canvas.offsetWidth || 600;
      h = canvas.offsetHeight || 280;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const waves = [
      { amp: 18, freq: 0.011, speed: 0.022, yRatio: 0.68, color: "rgba(200, 255, 41, 0.24)", width: 1.5 },
      { amp: 24, freq: 0.008, speed: -0.016, yRatio: 0.74, color: "rgba(255, 78, 38, 0.22)", width: 1.4 },
      { amp: 14, freq: 0.015, speed: 0.03, yRatio: 0.8, color: "rgba(242, 239, 232, 0.12)", width: 1.0 },
    ];

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      phase += 1;

      for (const wave of waves) {
        ctx.beginPath();
        const baseY = h * wave.yRatio;
        for (let x = 0; x <= w; x += 6) {
          const y =
            baseY +
            Math.sin(x * wave.freq + phase * wave.speed) * wave.amp +
            Math.cos(x * wave.freq * 0.5 - phase * wave.speed * 0.7) * (wave.amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.width;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    }

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}

const STAT_ICONS = [Briefcase, Layers, Zap, Medal];

export function StatsAndAITeaser() {
  return (
    <div className="space-y-12">
      {/* 4 Elevated Proof Cards with Animated Count-Up & Hover Glow */}
      <section aria-label="Highlights" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {portfolioData.stats.map((stat, idx) => {
          const Icon = STAT_ICONS[idx % STAT_ICONS.length];
          const isAcid = idx === 2;
          return (
            <m.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className="group relative overflow-hidden rounded-xl border border-[#383D3D] bg-[#131718] px-4 py-3.5 text-center transition-colors hover:border-[#FF4E26]/60 will-change-transform"
            >
              {/* Top accent line that illuminates on hover */}
              <div
                aria-hidden="true"
                className={
                  isAcid
                    ? "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#C8FF29] to-transparent opacity-40 transition-opacity group-hover:opacity-100"
                    : "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF4E26] to-transparent opacity-40 transition-opacity group-hover:opacity-100"
                }
              />

              <div className="mb-1.5 flex justify-center">
                <span
                  className={
                    isAcid
                      ? "inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[#C8FF29]/30 bg-[#C8FF29]/10 text-[#C8FF29]"
                      : "inline-flex h-6 w-6 items-center justify-center rounded-lg border border-[#FF4E26]/30 bg-[#FF4E26]/10 text-[#FF4E26]"
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>

              <p className="bg-gradient-to-r from-[#F2EFE8] to-[#FF4E26] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#F2EFE8]/65 transition-colors group-hover:text-[#F2EFE8]">
                {stat.label}
              </p>
            </m.div>
          );
        })}
      </section>

      {/* AI Lab Showcase Card with Live Streaming Preview */}
      <m.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-[#383D3D] bg-gradient-to-br from-[#1C2223] via-[#131718] to-[#080A0A] p-7 sm:p-10"
      >
        <CardNeuralWave />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#C8FF29]/10 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF29] px-3 py-1 font-mono text-xs font-bold text-[#080A0A]">
              <Bot className="h-3.5 w-3.5" />
              AI Lab · Grounded
            </span>
            <h2 className="text-2xl font-bold text-[#F2EFE8] sm:text-3xl">
              Interactive Portfolio AI Lab
            </h2>
            <p className="text-sm leading-relaxed text-[#F2EFE8]/75 sm:text-base">
              I design and integrate custom AI assistants grounded on real
              business data—turning static websites into intelligent,
              interactive experiences.
            </p>

            <div className="pt-1">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("open-kani-ai"))
                  }
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C8FF29] px-5 py-3 text-sm font-bold text-[#080A0A] shadow-lg shadow-[#C8FF29]/15 transition-all hover:shadow-[#C8FF29]/30"
                >
                  <Sparkles className="h-4 w-4" />
                  Try Ask AI
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <LiveAIPreviewTerminal />
          </div>
        </div>
      </m.section>
    </div>
  );
}
