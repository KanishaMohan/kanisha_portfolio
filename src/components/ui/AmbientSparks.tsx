"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  tone: "rust" | "acid" | "sand";
}

/**
 * 0-Lag Global Ambient Sparks Background.
 * Renders subtle drifting ember & acid sparks on a fixed pointer-events-none canvas.
 * Respects prefers-reduced-motion automatically.
 */
export function AmbientSparks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function createParticle(randomY = false): Particle {
      const r = Math.random();
      const tone: Particle["tone"] =
        r > 0.78 ? "acid" : r > 0.35 ? "rust" : "sand";
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(0.18 + Math.random() * 0.35),
        size: 1 + Math.random() * 1.4,
        alpha: 0.25 + Math.random() * 0.45,
        tone,
      };
    }

    const particles: Particle[] = Array.from({ length: 38 }, () =>
      createParticle(true)
    );

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -12 || p.x < -12 || p.x > width + 12) {
          particles[i] = createParticle(false);
          continue;
        }

        const fadeTop = Math.min(1, p.y / (height * 0.2));
        const opacity = p.alpha * fadeTop;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        if (p.tone === "rust") {
          ctx.fillStyle = `rgba(255, 78, 38, ${opacity})`;
        } else if (p.tone === "acid") {
          ctx.fillStyle = `rgba(200, 255, 41, ${opacity})`;
        } else {
          ctx.fillStyle = `rgba(242, 239, 232, ${opacity * 0.65})`;
        }

        ctx.fill();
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
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
