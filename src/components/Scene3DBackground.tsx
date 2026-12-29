"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./MotionContext";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface StarParticle {
  x: number;
  y: number;
  z: number;
  speed: number;
  size: number;
  alpha: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

const ICO_VERTICES: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map(normalize);

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTICES.length; i += 1) {
  for (let j = i + 1; j < ICO_VERTICES.length; j += 1) {
    const d = Math.hypot(
      ICO_VERTICES[i].x - ICO_VERTICES[j].x,
      ICO_VERTICES[i].y - ICO_VERTICES[j].y,
      ICO_VERTICES[i].z - ICO_VERTICES[j].z
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

const OCTA_VERTICES: Vec3[] = [
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x1 * cosZ - y2 * sinZ;
  const y3 = x1 * sinZ + y2 * cosZ;

  return { x: x3, y: y3, z: z2 };
}

function createStarField(count: number): StarParticle[] {
  // Deterministic pseudo-random seeding avoids hydration mismatch flickers.
  let seed = 20260724;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    x: (next() - 0.5) * 2.4,
    y: (next() - 0.5) * 2.2,
    z: next() * 1.9 + 0.1,
    speed: 0.0007 + next() * 0.0014,
    size: 1.0 + next() * 1.8,
    alpha: 0.22 + next() * 0.45,
  }));
}

export function Scene3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars = createStarField(74);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollRatio = 0;
    let time = 0;
    let rafId = 0;
    let lastTs = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(0);
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      rx: number,
      ry: number,
      rz: number,
      strokeAlpha: number,
      nodeAngle: number
    ) => {
      const segments = 64;
      ctx.beginPath();
      for (let i = 0; i <= segments; i += 1) {
        const theta = (i / segments) * Math.PI * 2;
        const pt = rotatePoint(
          { x: Math.cos(theta), y: 0, z: Math.sin(theta) },
          rx,
          ry,
          rz
        );
        const persp = 2.8 / (2.8 - pt.z);
        const px = cx + pt.x * radius * persp;
        const py = cy + pt.y * radius * persp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(96, 165, 250, ${strokeAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      const orb = rotatePoint(
        { x: Math.cos(nodeAngle), y: 0, z: Math.sin(nodeAngle) },
        rx,
        ry,
        rz
      );
      const orbP = 2.8 / (2.8 - orb.z);
      const ox = cx + orb.x * radius * orbP;
      const oy = cy + orb.y * radius * orbP;
      ctx.fillStyle = "rgba(147, 197, 253, 0.85)";
      ctx.beginPath();
      ctx.arc(ox, oy, orb.z > 0 ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fill();
    };

    const render = (dt: number) => {
      ctx.clearRect(0, 0, width, height);

      if (motionEnabled) {
        time += dt;
      }

      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      // 3D depth-sorted floating field that gently travels along Z
      const projectedStars: { x: number; y: number; z: number; alpha: number }[] = [];
      for (const s of stars) {
        if (motionEnabled) {
          s.z -= s.speed * (dt / 16.67);
          if (s.z < 0.12) s.z = 2.0;
        }
        const zDepth = s.z - scrollRatio * 0.18;
        const clampedZ = Math.max(0.18, ((zDepth % 2) + 2) % 2 || 0.2);
        const persp = 1.0 / clampedZ;
        const sx =
          width * 0.5 + (s.x + pointerX * 0.18) * width * 0.38 * persp;
        const sy =
          height * 0.5 +
          (s.y + pointerY * 0.14 - scrollRatio * 0.35) * height * 0.4 * persp;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
          continue;
        }

        const depthFade = Math.max(0, Math.min(1, 1 - clampedZ / 2.0));
        const alpha = s.alpha * depthFade * 0.9;
        const r = s.size * (0.65 + depthFade * 0.85);
        ctx.fillStyle = `rgba(148, 197, 253, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();

        if (clampedZ < 1.25) {
          projectedStars.push({ x: sx, y: sy, z: clampedZ, alpha });
        }
      }

      // Connect nearby foreground particles with subtle constellation lines
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projectedStars.length; i += 1) {
        const a = projectedStars[i];
        for (let j = i + 1; j < projectedStars.length; j += 1) {
          const b = projectedStars[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            const lineAlpha = (1 - dist / 135) * 0.12;
            ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Primary living 3D nested polyhedra + tilted orbital rings
      const isDesktop = width >= 960;
      const baseCx = isDesktop ? width * 0.74 : width * 0.5;
      const baseCy = isDesktop ? height * 0.48 : height * 0.58;
      const cx =
        baseCx + pointerX * 26 - scrollRatio * (isDesktop ? width * 0.22 : 0);
      const cy = baseCy + pointerY * 22 + Math.sin(time * 0.0008) * 10;
      const breath = 1 + Math.sin(time * 0.0012) * 0.03;
      const radius = Math.min(width, height) * (isDesktop ? 0.31 : 0.34) * breath;

      const rotY = time * 0.00028 + scrollRatio * 2.2 + pointerX * 0.55;
      const rotX = -0.32 + time * 0.00018 + scrollRatio * 0.9 + pointerY * 0.45;
      const rotZ = time * 0.00009;

      // Tilted orbital rings
      drawRing(
        cx,
        cy,
        radius * 1.28,
        1.12 + pointerY * 0.22,
        rotY * 0.35,
        0.38,
        0.16,
        time * 0.0009
      );
      drawRing(
        cx,
        cy,
        radius * 1.48,
        0.65 - pointerY * 0.18,
        -rotY * 0.25,
        -0.54,
        0.11,
        -time * 0.00065 + 2.1
      );

      // Outer wireframe icosahedron
      const icoProj = ICO_VERTICES.map((v) => {
        const r = rotatePoint(v, rotX, rotY, rotZ);
        const persp = 2.7 / (2.7 - r.z);
        return { x: cx + r.x * radius * persp, y: cy + r.y * radius * persp, z: r.z };
      });

      const fadeOnScroll = isDesktop ? 0.92 - scrollRatio * 0.32 : 0.52;
      ctx.lineWidth = 1.05;
      for (const [a, b] of ICO_EDGES) {
        const p1 = icoProj[a];
        const p2 = icoProj[b];
        const depth = (p1.z + p2.z) * 0.5;
        const alpha = (0.09 + ((depth + 1) / 2) * 0.24) * fadeOnScroll;
        ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      for (const p of icoProj) {
        const alpha = (0.24 + ((p.z + 1) / 2) * 0.58) * fadeOnScroll;
        ctx.fillStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 2.6 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner counter-rotating octahedron core
      const innerR = radius * 0.52;
      const octaProj = OCTA_VERTICES.map((v) => {
        const r = rotatePoint(v, -rotX * 1.4, -rotY * 1.65, -rotZ);
        const persp = 2.7 / (2.7 - r.z);
        return { x: cx + r.x * innerR * persp, y: cy + r.y * innerR * persp, z: r.z };
      });

      ctx.lineWidth = 1.25;
      for (const [a, b] of OCTA_EDGES) {
        const p1 = octaProj[a];
        const p2 = octaProj[b];
        const alpha = (0.18 + ((p1.z + p2.z + 2) / 4) * 0.28) * fadeOnScroll;
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    };

    const tick = (ts: number) => {
      if (document.visibilityState === "hidden") {
        lastTs = ts;
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const dt = lastTs ? Math.min(48, ts - lastTs) : 16.67;
      lastTs = ts;
      render(dt);
      if (motionEnabled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, height) - 0.5) * 2;
      if (!motionEnabled) render(0);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (!motionEnabled) render(0);
    };

    resize();
    onScroll();
    if (motionEnabled) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [motionEnabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full select-none"
    />
  );
}
