import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../lib/content";
import { caseStudies } from "../lib/case-studies";
import { flows } from "../lib/flows";
import { FlowConsole } from "./flow-console";
import { PreviewFrame } from "./preview-frame";

export function ProjectShowcase() {
  return <div className="project-showcase">
    {projects.map(({ name, category, description, technology, live, source, preview }, index) => (
      <article key={name} className="project-entry" data-story>
        <div className="project-text">
          <p className="mono">{category}</p><h3>{name}</h3><p>{description}</p>
          {technology && <p className="project-stack">{technology}</p>}
          <div className="project-links">
            <Link className="button primary" href={`/projects/${caseStudies[index].slug}`}>Case study <ArrowUpRight size={15}/></Link>
            {live && <a className="button secondary" href={live}>Live demo <ArrowUpRight size={15}/></a>}
            {source && <a className="button secondary" href={source}>GitHub <ArrowUpRight size={15}/></a>}
          </div>
          {index === 0 && <details className="architecture-detail"><summary>Technical architecture</summary><p>{caseStudies[0].architecture}</p><p>{caseStudies[0].technologies}</p></details>}
        </div>
        {"image" in preview ? (
          <PreviewFrame><Image src={preview.image} alt={preview.alt} width={1320} height={825} sizes="(max-width: 740px) 92vw, 60vw"/></PreviewFrame>
        ) : <FlowConsole stages={index === 1 ? flows.consent : flows.incident} title={index === 1 ? "Conversation" : "Incident workflow"}/>}
      </article>
    ))}
  </div>;
}
