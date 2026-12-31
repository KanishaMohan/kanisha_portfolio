"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Code2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

// 160 evenly distributed points on a unit sphere (Fibonacci lattice)
const SPHERE_POINTS: Point3D[] = Array.from({ length: 160 }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 160);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return {
    x: Math.sin(phi) * Math.cos(theta),
    y: Math.sin(phi) * Math.sin(theta),
    z: Math.cos(phi),
  };
});

// Sparse nearest-neighbor mesh edges for 0-lag rendering
const MESH_EDGES: [number, number][] = [];
for (let i = 0; i < SPHERE_POINTS.length; i++) {
  for (let j = i + 1; j < SPHERE_POINTS.length; j++) {
    const a = SPHERE_POINTS[i];
    const b = SPHERE_POINTS[j];
    const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    if (d < 0.35) {
      MESH_EDGES.push([i, j]);
    }
  }
}

interface SkillBeacon {
  title: string;
  href: string;
  icon: LucideIcon;
  point: Point3D;
  acid?: boolean;
}

// Positioned on the outer sphere shell
const SKILL_BEACONS: SkillBeacon[] = [
  {
    title: "Next.js & React",
    href: "/projects",
    icon: Code2,
    point: { x: -0.82, y: -0.42, z: -0.38 },
  },
  {
    title: "Gemini AI & RAG",
    href: "/ai-lab",
    icon: Sparkles,
    point: { x: 0.85, y: -0.32, z: -0.42 },
    acid: true,
  },
  {
    title: "Node.js & REST APIs",
    href: "/projects",
    icon: Server,
    point: { x: 0.02, y: 0.88, z: -0.46 },
  },
  {
    title: "MongoDB & MySQL",
    href: "/projects",
    icon: Database,
    point: { x: -0.78, y: 0.48, z: -0.4 },
  },
  {
    title: "Tailwind & UI Motion",
    href: "/about",
    icon: Layers,
    point: { x: 0.05, y: -0.92, z: -0.38 },
  },
  {
    title: "Postman & QA Testing",
    href: "/about",
    icon: ShieldCheck,
    point: { x: 0.78, y: 0.48, z: -0.4 },
    acid: true,
  },
];

/**
 * 0-Lag 3D Fibonacci Network Globe — responsive percentage-locked icons,
 * balanced Molten Rust orbital rings, and clean preloaded center portrait.
 */
export function WireframeSkillSphere() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const beaconRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let rotX = 0.18;
    let rotY = 0.3;
    let velX = 0.0006;
    let velY = 0.0024;
    let orbitPhase = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const size = 800;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 300;
    const fov = 840;

    function rotateAndProject(pt: Point3D) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.z * cosY + pt.x * sinY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + pt.y * sinX;

      const scale = fov / (fov + z2 * radius);
      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
        scale,
      };
    }

    function projectStatic(pt: Point3D) {
      const scale = fov / (fov + pt.z * radius);
      return {
        x: cx + pt.x * radius * scale,
        y: cy + pt.y * radius * scale,
        z: pt.z,
        scale,
      };
    }

    function getOrbitPoint(
      angle: number,
      tiltX: number,
      tiltZ: number,
      arcScale: number
    ): Point3D {
      const px = Math.cos(angle) * arcScale;
      const py0 = Math.sin(angle) * Math.sin(tiltX) * arcScale;
      const pz0 = Math.sin(angle) * Math.cos(tiltX) * arcScale;
      const px2 = px * Math.cos(tiltZ) - py0 * Math.sin(tiltZ);
      const py2 = px * Math.sin(tiltZ) + py0 * Math.cos(tiltZ);
      return { x: px2, y: py2, z: pz0 };
    }

    function drawStaticOrbitalArc(
      tiltX: number,
      tiltZ: number,
      arcScale: number,
      color: string,
      width: number,
      withSatellite = false
    ) {
      if (!ctx) return;
      ctx.beginPath();
      const steps = 84;
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const p = projectStatic(getOrbitPoint(a, tiltX, tiltZ, arcScale));
        if (s === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();

      if (withSatellite) {
        const sat = projectStatic(
          getOrbitPoint(orbitPhase, tiltX, tiltZ, arcScale)
        );
        const grad = ctx.createRadialGradient(
          sat.x,
          sat.y,
          0,
          sat.x,
          sat.y,
          10
        );
        grad.addColorStop(0, "rgba(255, 78, 38, 0.95)");
        grad.addColorStop(1, "rgba(255, 78, 38, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sat.x, sat.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#F2EFE8";
        ctx.fill();
      }
    }

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);

      orbitPhase += 0.012;
      if (!isDragging) {
        rotX += velX;
        rotY += velY;
        velX = velX * 0.96 + 0.0005 * 0.04;
        velY = velY * 0.96 + 0.0022 * 0.04;
      }

      const projected = SPHERE_POINTS.map(rotateAndProject);

      // 1. Network mesh lines
      ctx.lineWidth = 0.75;
      for (const [i, j] of MESH_EDGES) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) / 2;
        const alpha = Math.max(0.04, Math.min(0.2, 0.12 - avgZ * 0.08));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(242, 239, 232, ${alpha})`;
        ctx.stroke();
      }

      // 2. Static Molten Rust orbital arcs wrapping outside the larger dot sphere
      drawStaticOrbitalArc(0.45, -0.35, 1.12, "rgba(255, 78, 38, 0.6)", 1.5, true);
      drawStaticOrbitalArc(-0.42, 0.32, 1.17, "rgba(255, 78, 38, 0.28)", 1.1, false);

      // 3. Crisp Fibonacci dots
      for (const p of projected) {
        const alpha = Math.max(0.15, Math.min(0.9, 0.52 - p.z * 0.38));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z < 0 ? 1.6 : 1.0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 239, 232, ${alpha})`;
        ctx.fill();
      }

      // 4. Lock icon positions using responsive % of canvas size
      for (let idx = 0; idx < SKILL_BEACONS.length; idx++) {
        const beacon = SKILL_BEACONS[idx];
        const el = beaconRefs.current[idx];
        if (!el) continue;

        const p = rotateAndProject(beacon.point);
        const isFront = p.z < 0.25;
        const opacity = isFront
          ? Math.max(0.45, Math.min(1, 0.94 - p.z * 0.45))
          : 0.15;

        el.style.left = `${(p.x / size) * 100}%`;
        el.style.top = `${(p.y / size) * 100}%`;
        el.style.transform = `translate(-50%, -50%) scale(${
          isFront ? 1 : 0.82
        })`;
        el.style.opacity = String(opacity);
        el.style.pointerEvents = isFront ? "auto" : "none";
        el.style.zIndex = isFront ? "30" : "5";
      }

      animId = requestAnimationFrame(render);
    }

    function onPointerDown(e: PointerEvent) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas?.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      velY = dx * 0.007;
      velX = dy * 0.007;
      rotY += velY;
      rotX += velX;
    }

    function onPointerUp(e: PointerEvent) {
      isDragging = false;
      canvas?.releasePointerCapture(e.pointerId);
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <div className="relative flex aspect-square w-full max-w-[520px] items-center justify-center">
        {/* 0-Lag 3D Fibonacci Network Globe Canvas */}
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D Network Globe — drag to rotate"
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        />

        {/* Icon-Only Glowing Skill Nodes locked in % coordinates */}
        <div className="pointer-events-none absolute inset-0">
          {SKILL_BEACONS.map((beacon, idx) => {
            const Icon = beacon.icon;
            return (
              <button
                key={beacon.title}
                ref={(el) => {
                  beaconRefs.current[idx] = el;
                }}
                type="button"
                aria-label={beacon.title}
                onClick={() => {
                  if (beacon.href === "/ai-lab") {
                    window.dispatchEvent(new CustomEvent("open-kani-ai"));
                  } else {
                    router.push(beacon.href);
                  }
                }}
                className={
                  beacon.acid
                    ? "pointer-events-auto group absolute flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C8FF29]/80 bg-[#131718]/95 text-[#C8FF29] shadow-[0_0_16px_rgba(200,255,41,0.35)] backdrop-blur-md transition-transform hover:scale-115 will-change-transform"
                    : "pointer-events-auto group absolute flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#FF4E26]/80 bg-[#131718]/95 text-[#FF4E26] shadow-[0_0_16px_rgba(255,78,38,0.35)] backdrop-blur-md transition-transform hover:scale-115 will-change-transform"
                }
              >
                <Icon className="h-4 w-4" />
                <span
                  className={
                    beacon.acid
                      ? "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 scale-95 whitespace-nowrap rounded-lg border border-[#C8FF29]/50 bg-[#080A0A]/95 px-2.5 py-1 font-mono text-[10px] font-bold text-[#C8FF29] opacity-0 shadow-lg transition-all duration-150 group-hover:scale-100 group-hover:opacity-100"
                      : "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 scale-95 whitespace-nowrap rounded-lg border border-[#FF4E26]/50 bg-[#080A0A]/95 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F2EFE8] opacity-0 shadow-lg transition-all duration-150 group-hover:scale-100 group-hover:opacity-100"
                  }
                >
                  {beacon.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Subtle Inner Core Glow (Open 3D Globe) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-36 w-36 rounded-full bg-[#FF4E26]/12 blur-2xl"
        />
      </div>

      {/* Clean Drag Hint safely below the circle */}
      <span className="rounded-full border border-[#383D3D] bg-[#131718]/90 px-3.5 py-1 font-mono text-[10px] text-[#F2EFE8]/65">
        ↔ Drag globe to rotate · Click an icon
      </span>
    </div>
  );
}
