import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Aperture, Download, GitBranch, Layers3, Terminal } from "lucide-react";
import { HeroVisual } from "../components/hero-visual";
import { PageMotion } from "../components/page-motion";
import { ProjectShowcase } from "../components/project-showcase";
import { TechnologyMap } from "../components/systems";
import { EngineeringLab } from "../components/flow-console";
import { RecruiterSearch } from "../components/recruiter-search";
import { PointerEffects } from "../components/pointer-effects";
import { ThemeToggle } from "../components/theme";
import { experience, milestones, profile } from "../lib/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <PageMotion /><PointerEffects/>
      <header className="nav-shell">
        <div className="site-header wrap">
          <a href="#top" className="brand" aria-label="Love Kumar home"><Aperture size={24}/><span>LOVE<span className="brand-last"> KUMAR</span></span></a>
          <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Career</a><a href="#skills">Stack</a></nav>
          <div className="nav-actions"><a className="header-link" href="#contact">Contact <ArrowUpRight size={15}/></a><ThemeToggle/></div>
        </div>
      </header>
      <main id="main">
        <div className="hero-sequence" id="top"><section className="hero wrap" aria-labelledby="name">
          <HeroVisual />
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot"/> {profile.roles}</p>
            <h1 id="name" aria-label={profile.name}><span className="name-mask"><span>Love</span></span><span className="name-mask"><span>Kumar<i>.</i></span></span></h1>
            <p className="hero-description">From Code to Intelligence</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
              <a className="button secondary" href={profile.resume} download>Download résumé <Download size={16}/></a>
            </div>
          </div>
          <div className="hero-bottom"><a href="#about"><ArrowDown size={14}/> Scroll to explore</a><span className="story-caption"><span>Neural field</span><span>System architecture</span></span></div>
        </section></div>
        <div className="chapters">
          <section className="chapter wrap about-chapter" id="about" data-story>
            <div className="chapter-copy">
              <p className="eyebrow section-label">About</p>
              <h2>From application<br/>to intelligence<span>.</span></h2>
              <p className="section-copy">{profile.summary}</p><p className="mono profile-experience">{profile.experience} of experience</p>
            </div>
            <div className="layer-stage" aria-label="Interface, application and intelligence layers">
              <div className="layer-deck" data-depth>
                <div className="system-layer"><Terminal/><span>Interface</span></div>
                <div className="system-layer"><Layers3/><span>Application</span></div>
                <div className="system-layer"><GitBranch/><span>Intelligence</span></div>
              </div>
            </div>
          </section>
          <section className="chapter wrap" id="work">
            <p className="eyebrow section-label">Featured projects</p>
            <h2>Selected work<span>.</span></h2>
            <ProjectShowcase />
          </section>
          <section className="chapter wrap" id="lab">
            <div className="chapter-heading">
              <div><p className="eyebrow section-label">Architecture demo</p><h2>Trace the answer<span>.</span></h2></div>
              <p className="section-copy">Explore how retrieval and tool calls move through an AI system.</p>
            </div>
            <EngineeringLab />
          </section>
          <section className="chapter wrap" id="experience">
            <p className="eyebrow section-label">Professional experience</p>
            <h2>Career timeline<span>.</span></h2>
            <ol className="career-list">
              {experience.map(role => <li key={role.role} data-reveal>
                <div className="career-date"><span className="mono">{role.dates}</span></div>
                <div className="career-role"><h3>{role.role}</h3><p>{role.company}</p><p className="mono career-stack">{role.role === "Software Engineer" ? "React · Node.js · MySQL · REST APIs" : "React · REST APIs"}</p>
                  <ul>{role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                </div>
              </li>)}
            </ol>
          </section>
          <section className="chapter wrap" id="skills">
            <div className="chapter-heading">
              <div><p className="eyebrow section-label">Technical skills</p><h2>Connected systems<span>.</span></h2></div>
              <p className="section-copy">Select a layer to explore the tools I use across the stack.</p>
            </div>
            <TechnologyMap />
          </section>
          <section className="chapter wrap" id="achievements">
            <p className="eyebrow section-label">Education &amp; achievements</p>
            <h2>Milestones<span>.</span></h2>
            <div className="milestone-grid">{milestones.map(item => <div key={item.label} data-reveal>
              <strong>{item.value}</strong><h3>{item.label}</h3><p>{item.detail}</p>
            </div>)}</div>
          </section>
          <section className="chapter wrap" id="recruiter"><p className="eyebrow section-label">Recruiter FAQ</p><h2>Ask about Love Kumar<span>.</span></h2><p className="section-copy">Search verified résumé and project information.</p><RecruiterSearch/></section>
          <section className="chapter wrap resume-callout" id="resume">
            <div><p className="eyebrow section-label">Résumé</p><h2>Career overview<span>.</span></h2></div>
            <div className="resume-actions"><Link className="button secondary" href="/resume">View résumé <ArrowUpRight size={18}/></Link><a className="button primary" href={profile.resume} download>Download PDF <Download size={17}/></a></div>
          </section>
          <section className="chapter wrap contact-chapter" id="contact">
            <p className="eyebrow section-label">Contact · {profile.location}</p>
            <h2>Let’s talk<span>.</span></h2>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={22}/></a>
            <div className="contact-links"><a className="button secondary" href={profile.github}>GitHub <ArrowUpRight size={15}/></a><a className="button secondary" href={profile.linkedin}>LinkedIn <ArrowUpRight size={15}/></a><a className="button secondary" href="#recruiter">Recruiter FAQ <ArrowUpRight size={15}/></a><a className="button secondary" href={profile.leetcode}>LeetCode <ArrowUpRight size={15}/></a></div>
          </section>
        </div>
      </main>
      <footer className="wrap footer"><span>LOVE KUMAR</span><a href="#top">Back to top <ArrowUpRight size={15}/></a></footer>
    </>
  );
}





