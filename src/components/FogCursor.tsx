"use client";

import { useEffect, useRef } from "react";

export default function FogCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let animationFrame = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      element.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      animationFrame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    tick();

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full bg-blue-600/30 blur-3xl dark:bg-blue-500/30"
    />
  );
}
