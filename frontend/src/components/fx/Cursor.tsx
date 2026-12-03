"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let size = 40;
    let targetSize = 40;
    let visible = false;
    let raf = 0;

    const show = (on: boolean) => {
      visible = on;
      dot.style.opacity = on ? "1" : "0";
      ring.style.opacity = on ? "1" : "0";
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        rx = x;
        ry = y;
        show(true);
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.("[data-cursor], a, button");
      const text = target?.getAttribute("data-cursor") ?? "";
      label.textContent = text;
      ring.classList.toggle("is-label", Boolean(text));
      ring.classList.toggle("is-hover", Boolean(target) && !text);
      targetSize = text ? 96 : target ? 64 : 40;
    };

    const onLeave = () => show(false);

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      size += (targetSize - size) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      root.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[300] flex h-10 w-10 items-center justify-center rounded-full border border-white/50 opacity-0 transition-[opacity,background-color,border-color] duration-300"
      >
        <span
          ref={labelRef}
          className="cursor-label text-[11px] font-semibold uppercase tracking-[0.18em] text-white opacity-0 transition-opacity duration-300"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[301] h-1.5 w-1.5 rounded-full bg-white opacity-0 mix-blend-difference transition-opacity duration-300"
      />
    </>
  );
}
