"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface PixelatedCanvasProps {
  src: string;
  width?: number;
  height?: number;
  cellSize?: number;
  dotScale?: number;
  dropoutStrength?: number;
  distortionStrength?: number;
  distortionRadius?: number;
  tintColor?: string;
  tintStrength?: number;
  className?: string;
}

interface Cell {
  bx: number;
  by: number;
  color: string;
}

/**
 * 0-Lag Aceternity-inspired PixelatedCanvas.
 * Transparent background (no outer box), fine cellSize for crisp facial detail,
 * and interactive swirl distortion on hover only.
 */
export function PixelatedCanvas({
  src,
  width = 360,
  height = 440,
  cellSize = 3,
  dotScale = 0.9,
  dropoutStrength = 0.25,
  distortionStrength = 3.0,
  distortionRadius = 80,
  tintColor = "#FF4E26",
  tintStrength = 0.05,
  className,
}: PixelatedCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const tintHex = tintColor.replace("#", "");
    const tR = parseInt(tintHex.slice(0, 2), 16) || 255;
    const tG = parseInt(tintHex.slice(2, 4), 16) || 78;
    const tB = parseInt(tintHex.slice(4, 6), 16) || 38;

    let cells: Cell[] = [];
    let animId = 0;
    let isHovered = false;
    let targetX = width / 2;
    let targetY = height / 2;
    let curX = width / 2;
    let curY = height / 2;
    let hoverEnergy = 0;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    function buildCells() {
      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const octx = off.getContext("2d");
      if (!octx) return;

      const imgAspect = img.width / img.height;
      const boxAspect = width / height;
      let sx = 0;
      const sy = 0;
      let sw = img.width;
      let sh = img.height;
      if (imgAspect > boxAspect) {
        sw = img.height * boxAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / boxAspect;
      }
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
      const data = octx.getImageData(0, 0, width, height).data;

      const cx = width * 0.48;
      const cy = height * 0.44;
      const built: Cell[] = [];

      for (let y = 0; y < height; y += cellSize) {
        for (let x = 0; x < width; x += cellSize) {
          const px = Math.min(width - 1, Math.floor(x + cellSize / 2));
          const py = Math.min(height - 1, Math.floor(y + cellSize / 2));
          const idx = (py * width + px) * 4;

          let r = data[idx];
          let g = data[idx + 1];
          let b = data[idx + 2];
          const a = data[idx + 3];
          if (a < 20) continue;

          // Keep full face & upper body 100% solid; gently dissolve only outer edges
          const dx = (px - cx) / (width * 0.48);
          const dy = (py - cy) / (height * 0.5);
          const dist = Math.hypot(dx, dy);
          const fade = Math.max(0, Math.min(1, 1 - (dist - 0.72) / 0.34));
          if (fade <= 0.03) continue;

          const hash = ((x * 73856093) ^ (y * 19349663)) >>> 0;
          const rand = (hash % 1000) / 1000;
          if (fade < 0.96 && rand > fade * (1 - dropoutStrength * 0.4)) {
            continue;
          }

          r = Math.min(255, Math.round(r * (1 - tintStrength) + tR * tintStrength));
          g = Math.min(255, Math.round(g * (1 - tintStrength) + tG * tintStrength));
          b = Math.min(255, Math.round(b * (1 - tintStrength) + tB * tintStrength));

          built.push({
            bx: x + cellSize / 2,
            by: y + cellSize / 2,
            color: `rgba(${r},${g},${b},${fade.toFixed(2)})`,
          });
        }
      }

      cells = built;
      drawFrame();
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const dotSize = cellSize * dotScale;
      const half = dotSize / 2;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        let x = c.bx;
        let y = c.by;

        if (hoverEnergy > 0.005) {
          const dx = x - curX;
          const dy = y - curY;
          const dist = Math.hypot(dx, dy);
          if (dist < distortionRadius && dist > 0.01) {
            const influence = (1 - dist / distortionRadius) * hoverEnergy;
            const angle = influence * distortionStrength * 0.85;
            const cosA = Math.cos(angle);
            const sinA = Math.sin(angle);
            const rx = dx * cosA - dy * sinA;
            const ry = dx * sinA + dy * cosA;
            x = curX + rx * (1 + influence * 0.14);
            y = curY + ry * (1 + influence * 0.14);
          }
        }

        ctx.fillStyle = c.color;
        ctx.fillRect(x - half, y - half, dotSize, dotSize);
      }
    }

    function tick() {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      hoverEnergy += ((isHovered ? 1 : 0) - hoverEnergy) * 0.14;

      drawFrame();

      if (isHovered || hoverEnergy > 0.008) {
        animId = requestAnimationFrame(tick);
      } else {
        animId = 0;
      }
    }

    function startLoop() {
      if (!animId) {
        animId = requestAnimationFrame(tick);
      }
    }

    function onPointerMove(e: PointerEvent) {
      const rect = canvas?.getBoundingClientRect();
      if (!rect) return;
      targetX = ((e.clientX - rect.left) / rect.width) * width;
      targetY = ((e.clientY - rect.top) / rect.height) * height;
      isHovered = true;
      startLoop();
    }

    function onPointerLeave() {
      isHovered = false;
      startLoop();
    }

    img.onload = buildCells;
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [
    src,
    width,
    height,
    cellSize,
    dotScale,
    dropoutStrength,
    distortionStrength,
    distortionRadius,
    tintColor,
    tintStrength,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive Pixelated Portrait"
      className={cn("block bg-transparent", className)}
      style={{ width, height, maxWidth: "100%" }}
    />
  );
}
