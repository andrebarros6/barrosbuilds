"use client";

import { useEffect } from "react";

/**
 * Presses each `.wb-land` stamp once when it scrolls into view. Stamps are
 * always visible; the press is a short scale animation, so captures, print,
 * no-JS and reduced motion all show every stamp.
 */
export default function LandStamps() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stamps = Array.from(document.querySelectorAll<HTMLElement>(".wb-land"));
    const below = stamps.filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const i = below.indexOf(el);
          window.setTimeout(() => (el.dataset.landed = "true"), Math.max(0, i % 10) * 70);
          io.unobserve(el);
        });
      },
      { threshold: 0.3 },
    );
    below.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
