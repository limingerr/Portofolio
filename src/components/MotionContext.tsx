"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface MotionContextValue {
  motionEnabled: boolean;
  reducedMotion: boolean;
  toggleMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: true,
  reducedMotion: false,
  toggleMotion: () => {},
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const motionEnabled = !reducedMotion && !userPaused;

  const toggleMotion = () => {
    if (reducedMotion) return;
    setUserPaused((prev) => !prev);
  };

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled
      ? "live"
      : "paused";
  }, [motionEnabled]);

  return (
    <MotionContext.Provider
      value={{ motionEnabled, reducedMotion, toggleMotion }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionContext);
}
