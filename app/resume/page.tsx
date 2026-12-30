import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { experience, milestones, profile, projects, stack } from "../../lib/content";

export const metadata = { title: "Résumé | Love Kumar" };

export default function Resume() {
  return <main className="resume-page wrap">
    <Link className="button secondary" href="/#resume"><ArrowLeft size={16}/> Portfolio</Link>
    <h1>{profile.name}<span>.</span></h1>
    <p>{profile.roles} · {profile.location} · {profile.experience} of experience</p>
    <p><a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.leetcode}>LeetCode</a></p>
    <p>{profile.summary}</p><a className="button primary" href={profile.resume} download>Download PDF <Download size={17}/></a>
    <h2>Experience</h2>
    {experience.map(role => <article key={role.role}>
      <h3>{role.role}</h3><p>{role.company} · {role.dates}</p>
      <ul>{role.highlights.map(item => <li key={item}>{item}</li>)}</ul>
    </article>)}
    <h2>Projects</h2>
    {projects.map(project => <article key={project.name}><h3>{project.name}</h3><p>{project.description}</p></article>)}
    <h2>Technical skills</h2>
    <ul>{stack.map(item => <li key={item.name}>{item.tools}</li>)}</ul>
    <h2>Education and achievements</h2>
    <ul>{milestones.map(item => <li key={item.label}>{item.value} · {item.label} · {item.detail}</li>)}</ul>
  </main>;
}


