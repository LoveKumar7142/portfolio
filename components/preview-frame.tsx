"use client";
import type { ReactNode } from "react";

export function PreviewFrame({children}: {children: ReactNode}) {
  return <div className="project-stage browser-preview" data-depth onPointerMove={event => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", ((event.clientY-box.top)/box.height-.5)*-9 + "deg");
    event.currentTarget.style.setProperty("--pointer-y", ((event.clientX-box.left)/box.width-.5)*12 + "deg");
  }} onPointerLeave={event => {
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
  }}>
    <div className="browser-chrome" aria-hidden="true"><i/><i/><i/><span>Stock Intelligence</span></div>
    {children}
  </div>;
}
