"use client";

import { useRef, useState, type ReactNode, type PointerEvent } from "react";

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltFrame({
  children,
  className = "",
  maxTilt = 8,
}: TiltFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const paused = document.documentElement.dataset.motion === "paused";
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    return !reduced && !paused && finePointer;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || !canTilt()) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    if (!isInteracting) setIsInteracting(true);
    el.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`;
    el.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    setIsInteracting(false);
    if (!el) return;
    el.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div className={`tilt-stage ${className}`}>
      <div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`tilt-plane ${isInteracting ? "is-interacting" : ""}`}
      >
        {children}
        <div className="tilt-glare rounded-[inherit]" aria-hidden="true" />
      </div>
    </div>
  );
}
