import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies } from "../../../lib/case-studies";
import { projects } from "../../../lib/content";
import { FlowConsole } from "../../../components/flow-console";
import { flows } from "../../../lib/flows";

type Props = { params: Promise<{slug: string}> };
export function generateStaticParams() { return caseStudies.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  const project = projects[caseStudies.findIndex(item => item.slug === slug)];
  return project ? {title: project.name + " | Love Kumar", description: project.description} : {};
}

export default async function CaseStudy({params}: Props) {
  const {slug} = await params;
  const index = caseStudies.findIndex(item => item.slug === slug);
  if (index === -1) notFound();
  const study = caseStudies[index];
  const project = projects[index];
  const sections = [
    ["Problem",study.problem],["My contribution",study.contribution],["Architecture",study.architecture],
    ["Technologies",study.technologies],["Implementation",study.implementation],["Challenges",study.challenge],
    ["Verified results",study.result],
  ];
  return <main className="wrap case-study">
    <Link className="button secondary" href="/#work">← Selected work</Link>
    <h1>{project.name}<span>.</span></h1><p className="section-copy">{project.description}</p>
    {"image" in project.preview && <Image className="case-image" src={project.preview.image} alt={project.preview.alt} width={1320} height={825} sizes="(max-width: 740px) 92vw, 900px"/>}
    {index > 0 && <FlowConsole stages={index === 1 ? flows.consent : flows.incident} title={project.name}/>}
    <div className="case-sections">{sections.map(([title,body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div>
    <div className="project-links">{project.live && <a className="button primary" href={project.live}>Live demo ↗</a>}{project.source && <a className="button secondary" href={project.source}>GitHub ↗</a>}</div>
  </main>;
}

