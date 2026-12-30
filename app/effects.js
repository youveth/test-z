"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelector("video")?.pause();
      return;
    }
    const onScroll = () => document.documentElement.style.setProperty("--y", Math.min(scrollY, 900));
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.theme = root.dataset.theme; } catch {}
  };

  return <button className="toggle" onClick={toggle} aria-label="Switch light or dark theme">◐</button>;
}
