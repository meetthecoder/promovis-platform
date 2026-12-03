import type { CSSProperties } from "react";

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** 0 → 1 progress of the page scrolling through a tall element that holds a sticky child. */
export function stickyProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  return total > 0 ? clamp(-rect.top / total) : 0;
}

/** Runs `update` once now and at most once per animation frame while scrolling or resizing. */
export function onScrollFrame(update: () => void) {
  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      update();
    });
  };
  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** Stagger helper for elements using `data-reveal` / `data-hero` transitions. */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
