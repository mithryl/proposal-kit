"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

const MAX_TILT = 5; // degrees

/* Outer bezel that lights its 1px edge under the cursor and tilts
   toward it in 3D. Ported from the main site; dependency-free here. */
export function SpotlightShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useRef<boolean | null>(null);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);

    if (reduced.current === null) {
      reduced.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
    }
    if (reduced.current || e.pointerType !== "mouse") return;
    const rotY = (x / rect.width - 0.5) * MAX_TILT * 2;
    const rotX = (0.5 - y / rect.height) * MAX_TILT * 2;
    el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (el) el.style.transform = "";
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-shell transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${className}`}
    >
      <span aria-hidden="true" className="spotlight-border" />
      {children}
    </div>
  );
}
