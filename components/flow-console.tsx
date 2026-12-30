"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { flows, type FlowStage } from "../lib/flows";

export function FlowConsole({ stages, title }: { stages: FlowStage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const id = useId();
  const consoleRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (consoleRef.current) observer.observe(consoleRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setTimeout(() => {
      if (active === stages.length - 1) setPlaying(false);
      else setActive(active + 1);
    }, 1350);
    return () => clearTimeout(timer);
  }, [active, playing, stages.length, visible]);

  return <div className="rag flow-console" ref={consoleRef}>
    <div className="rag-toolbar">
      <span className="mono">{title} · Simulation</span>
      <button className="button secondary" type="button" onClick={() => {
        if (!playing) setActive(0);
        setPlaying(!playing);
      }}>{playing ? <><Square size={14}/> Stop</> : <><Play size={14}/> Run</>}</button>
    </div>
    <div className="packet-steps" role="group" aria-label={title}>
      {stages.map((stage,index) => <div key={stage.name} className="packet-step">
        <button type="button" aria-pressed={index === active} aria-controls={id} onClick={() => {setActive(index);setPlaying(false);}}>
          <span className="mono">{String(index + 1).padStart(2,"0")}</span>{stage.name}
        </button>
        {index < stages.length - 1 && <span className={playing && visible && active === index ? "packet-wire sending" : "packet-wire"} aria-hidden="true"/>}
      </div>)}
    </div>
    <div className="rag-output" id={id} aria-live="polite"><p className="mono">{stages[active].name}</p><output>{stages[active].detail}</output></div>
  </div>;
}

export function EngineeringLab() {
  const [mode,setMode] = useState<"rag"|"mcp">("rag");
  return <div>
    <div className="lab-tabs" role="group" aria-label="Choose an AI simulation">
      {(["rag","mcp"] as const).map(name => <button className="button secondary" key={name} type="button" aria-pressed={mode===name} onClick={() => setMode(name)}>{name.toUpperCase()}</button>)}
    </div>
    <FlowConsole key={mode} stages={flows[mode]} title={mode.toUpperCase()}/>
  </div>;
}

