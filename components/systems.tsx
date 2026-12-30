"use client";

import { useId, useState } from "react";
import { siReact, siNodedotjs, siMysql, siPython, siGit, siJavascript, siTypescript, siTailwindcss, siExpress, siFastapi, siSqlite, siMongodb, siPrisma, siLangchain, siGithub, siPostman, siRedis, siGrafana, siK6, siRedux, siReactquery, siPm2 } from "simple-icons";
import { Boxes, Code2, Database, Network, Server, Wrench } from "lucide-react";
import { stack } from "../lib/content";

const brands = {
  "JavaScript": siJavascript, "TypeScript": siTypescript, "Python": siPython, "React.js": siReact,
  "Redux Toolkit": siRedux, "TanStack Query": siReactquery, "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs, "Express.js": siExpress, "FastAPI": siFastapi, "MySQL": siMysql,
  "SQLite": siSqlite, "MongoDB": siMongodb, "Prisma ORM": siPrisma, "LangChain": siLangchain,
  "Git": siGit, "GitHub": siGithub, "Postman": siPostman, "Redis": siRedis, "PM2": siPm2, "Grafana": siGrafana, "k6": siK6,
};

const technologyIcons = [Code2, Boxes, Server, Database, Network, Wrench];
const nodePositions = [[20, 19], [80, 19], [20, 50], [80, 50], [20, 81], [80, 81]];

const usage: Record<string, {detail: string; href: string}> = {
  "RAG": {detail:"Retrieves document evidence for Stock Intelligence research.",href:"/projects/stock-intelligence"},
  "MCP": {detail:"Connects Stock Intelligence to AI research tools.",href:"/projects/stock-intelligence"},
  "SQLite": {detail:"Supports authenticated Stock Intelligence research workspaces.",href:"/projects/stock-intelligence"},
  "React.js": {detail:"Powers the enterprise incident and consent interface.",href:"/projects/breach-management"},
  "Node.js": {detail:"Runs the enterprise REST API that serves incident workflows.",href:"/projects/breach-management"},
  "MySQL": {detail:"Provides relational storage for consent and incident workflows.",href:"/projects/breach-management"},
  "FastAPI": {detail:"Serves the Python consent chatbot.",href:"/projects/consent-chatbot"},
  "Python": {detail:"Implements the consent chatbot and its model integrations.",href:"/projects/consent-chatbot"},
  "LLM APIs": {detail:"Connect the consent chatbot to cloud and local model providers.",href:"/projects/consent-chatbot"},
};

export function TechnologyMap() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState("");
  const id = useId();
  const item = stack[active];

  return <div className="technology-map">
    <div className="technology-board" role="group" aria-label="Choose a technology layer">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodePositions.map(([x, y], index) => (
          <path key={index} className={index === active ? "active-trace" : ""} d={`M50 50 H${x} V${y}`} />
        ))}
      </svg>
      <div className="technology-core" aria-hidden="true"><Network size={25}/></div>
      {stack.map((entry, index) => {
        const Icon = technologyIcons[index];
        const [left, top] = nodePositions[index];
        return <button type="button" key={entry.name} style={{left: left + "%", top: top + "%"}} aria-pressed={active === index} aria-controls={id} onClick={() => {setActive(index);setSelected("");}}>
          <Icon size={18}/>{entry.name}
        </button>;
      })}
    </div>
    <div id={id} className="technology-detail" aria-live="polite">
      <p className="mono">{item.name}</p>
      <ul className="skill-list">{item.tools.split(" · ").map(tool => {
        const icon = brands[tool as keyof typeof brands];
        return <li key={tool}><button type="button" aria-pressed={selected === tool} onClick={() => setSelected(tool)}>
          {icon && <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d={icon.path}/></svg>}{tool}
        </button></li>;
      })}</ul>
      {selected && <div className="technology-context">
        {usage[selected] ? <><p>{usage[selected].detail}</p><a href={usage[selected].href}>Explore case study ↗</a></> : <p>{selected} is listed under {item.name.toLowerCase()} in the verified résumé.</p>}
      </div>}
    </div>
  </div>;
}


