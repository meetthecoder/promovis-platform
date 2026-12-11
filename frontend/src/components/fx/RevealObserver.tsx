"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const FROM: Record<string, Keyframe> = {
  up: { opacity: 0, transform: "translate3d(0, 60px, 0)" },
  zoom: { opacity: 0, transform: "scale(0.82) translate3d(0, 40px, 0)" },
  fade: { opacity: 0 },
};

/** Plays the entrance of every `[data-reveal]` element the first time it scrolls into view,
 *  including elements that stream in after the page loads.
 *
 *  The animation runs through the Web Animations API instead of toggling a class: content inside
 *  a Suspense boundary can still be waiting to hydrate, and changing its attributes would make
 *  React report a hydration mismatch. Animations change how the element looks, not its HTML. */
export default function RevealObserver() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // CSS already shows everything.
    const seen = new WeakSet<Element>();

    const reveal = (el: HTMLElement) => {
      const kind = el.dataset.reveal ?? "up";
      const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
      if (kind === "mask") {
        (el.firstElementChild as HTMLElement | null)?.animate(
          [{ transform: "translate3d(0, 110%, 0)" }, { transform: "none" }],
          { duration: 1200, delay, easing: EASE, fill: "both" }
        );
        return;
      }
      el.animate([FROM[kind] ?? FROM.up, { opacity: 1, transform: "none" }], {
        duration: 1100,
        delay,
        easing: EASE,
        fill: "both",
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    const watch = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    };

    document.querySelectorAll("[data-reveal]").forEach(watch);
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations)
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]")) watch(node);
          node.querySelectorAll("[data-reveal]").forEach(watch);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
