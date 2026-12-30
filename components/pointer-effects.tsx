"use client";

import { useEffect, useRef } from "react";

export function PointerEffects() {
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let active: HTMLElement | null = null;

    function clear() {
      active?.style.removeProperty("--magnet-x");
      active?.style.removeProperty("--magnet-y");
      active = null;
      if (cursor.current) cursor.current.style.opacity = "0";
    }

    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(".hero-actions .button");
      if (!button) { clear(); return; }
      if (active && button !== active) clear();
      active = button;
      const bounds = button.getBoundingClientRect();
      button.style.setProperty("--magnet-x", (event.clientX - bounds.left - bounds.width / 2) * .10 + "px");
      button.style.setProperty("--magnet-y", (event.clientY - bounds.top - bounds.height / 2) * .15 + "px");
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
        cursor.current.style.opacity = "1";
      }
    }

    window.addEventListener("pointermove", move, {passive:true});
    window.addEventListener("blur", clear);
    document.addEventListener("pointerleave", clear);
    media.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", clear);
      document.removeEventListener("pointerleave", clear);
      media.removeEventListener("change", clear);
    };
  }, []);
  return <div className="pointer-ring" ref={cursor} aria-hidden="true"/>;
}
