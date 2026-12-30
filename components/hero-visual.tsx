"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { edges, nodes } from "../lib/neural-field";

const Scene = dynamic(() => import("./neural-scene"), { ssr: false });
const project = ([x, y]: number[]) => [Math.round(320 + x * 176), Math.round(300 + y * 176)];
const edgePaths = [false, true].map(front => edges
  .filter(([a]) => (nodes[a][2] > 0) === front)
  .map(([a, b]) => `M${project(nodes[a]).join(",")}L${project(nodes[b]).join(",")}`)
  .join(""));
const pointPaths = [false, true].map(front => nodes
  .filter((node, index) => (node[2] > 0) === front && index % 23 !== 0)
  .map(node => `M${project(node).join(",")}h.01`)
  .join(""));

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce), (max-width: 740px)");
    const update = () => {
      if (media.matches) { setEnabled(false); setReady(false); return; }
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2");
      if (gl) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        setEnabled(true);
      }
    };
    const timer = window.setTimeout(update, 950);
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => { clearTimeout(timer); observer.disconnect(); media.removeEventListener("change", update); };
  }, []);
  return <div className="visual" ref={ref} aria-hidden="true">
    <svg className="field" viewBox="0 0 640 600" fill="none">
      <circle cx="320" cy="300" r="220" className="orbit"/>
      <circle cx="320" cy="300" r="251" className="orbit dashed"/>
      <ellipse cx="320" cy="300" rx="268" ry="72" transform="rotate(-28 320 300)" className="orbit orbit-bright"/>
      <path d="M 50 300 H 590 M 320 38 V 562" className="orbit dashed"/>
      <circle cx="320" cy="300" r="180" fill="#e9430b" opacity=".07"/>
      <g className={ready ? "fallback hidden-field" : "fallback"}>
        {edgePaths.map((d, index) => <path key={index} d={d} stroke="var(--neural-wire)" opacity={index ? .26 : .08}/>)}
        {pointPaths.map((d, index) => <path key={index} d={d} stroke="var(--neural-point)" strokeWidth="2.1" strokeLinecap="round" opacity={index ? .87 : .26}/>)}
        {nodes.filter((_, index) => index % 23 === 0).map((node, index) => {
          const [cx, cy] = project(node);
          return <circle key={index} cx={cx} cy={cy} r="2.5" fill="var(--neural-pulse)" opacity={node[2] > 0 ? .87 : .26}/>;
        })}
      </g>
      <circle cx="518" cy="198" r="4" className="orbit-node"/><circle cx="124" cy="404" r="3" className="orbit-node"/>
      <path d="M 497 149 H 552 V 119 H 590 M 141 437 H 88 V 467 H 48" className="orbit"/>
      <text x="545" y="107">N / 01</text><text x="48" y="488">S / 02</text>
    </svg>
    {enabled && <div className="canvas"><Scene visible={visible} onReady={setReady}/></div>}
  </div>;
}


