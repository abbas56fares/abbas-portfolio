"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, MoveUpRight, Code2, Layers3, Sparkles, Terminal } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { experience } from "@/content/experience";
import { skillGroups, technologies } from "@/content/skills";
import { ScrollFilm } from "@/components/scroll-film";

const Workspace = dynamic(() => import("@/features/workspace/components/workspace-scene"), {
  ssr: false,
  loading: () => <div className="scene-loading"><span className="loader-dot" /> Preparing interactive workspace</div>,
});

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTech, setActiveTech] = useState(technologies[0]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!root.current || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-kicker", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15 });
      gsap.fromTo(".hero-title-line", { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" });
      gsap.fromTo(".hero-bottom", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.65 });
      gsap.to(".hero-orb", { yPercent: 32, rotate: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 36, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true }
        });
      });
      gsap.utils.toArray<HTMLElement>(".project-row").forEach((element) => {
        gsap.fromTo(element, { y: 38, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true }
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reduceMotion]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={root}>
      <header className="site-header">
        <Link href="#" className="brand-mark" aria-label="Abbas Fares home"><span>AF</span><i /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-availability" href="#contact"><span className="availability-dot" /> Available for opportunities <ArrowUpRight size={14}/></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      {menuOpen && <nav className="mobile-nav">{navItems.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}</nav>}

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-orb" aria-hidden="true"><div className="orb-inner" /><span className="orb-cross">+</span></div>
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><span className="availability-dot" /> SOFTWARE ENGINEER <span className="eyebrow-separator">/</span> {profile.location.toUpperCase()}</p>
          <h1 className="hero-title">
            <span className="hero-line"><span className="hero-title-line">Building</span></span>
            <span className="hero-line"><span className="hero-title-line">what's <em>next.</em></span></span>
          </h1>
          <div className="hero-bottom">
            <p>{profile.intro}</p>
            <a href="#work" className="circle-link" aria-label="Explore selected work"><ArrowDown size={20}/></a>
          </div>
        </div>
        <div className="hero-index"><span>PORTFOLIO</span><span>2026 — 2027</span></div>
        <div className="hero-scroll"><span className="scroll-line" /> SCROLL TO EXPLORE</div>
      </section>

      <ScrollFilm />

      <section className="intro-section section-pad" id="about">
        <div className="section-meta" data-reveal><span>01 / A LITTLE ABOUT ME</span><span>THE PERSON BEHIND THE PIXELS</span></div>
        <div className="intro-grid">
          <h2 data-reveal>I like turning <span>complex problems</span> into clear, useful software.</h2>
          <div className="intro-aside" data-reveal>
            <p>{profile.bio}</p>
            <a href="#journey" className="text-link">A little more about my journey <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="principles">
          <div data-reveal><span className="principle-icon"><Code2/></span><h3>Think in systems</h3><p>Understand the problem, model the moving parts, then build with purpose.</p></div>
          <div data-reveal><span className="principle-icon"><Layers3/></span><h3>Keep it useful</h3><p>Good engineering is measured by the value and reliability it creates.</p></div>
          <div data-reveal><span className="principle-icon"><Sparkles/></span><h3>Stay curious</h3><p>Explore new tools without losing sight of fundamentals and trade-offs.</p></div>
        </div>
      </section>

      <section className="workspace-section section-pad" id="workspace">
        <div className="section-meta" data-reveal><span>02 / HOW I THINK</span><span>AN INTERACTIVE SYSTEM</span></div>
        <div className="workspace-heading" data-reveal><div><p className="eyebrow">THE ENGINEERING WORKSPACE</p><h2>Different layers.<br/><em>One system.</em></h2></div><p>Explore the building blocks I use to turn an idea into a working product. Select an object to inspect its role.</p></div>
        <div className="workspace-frame"><Workspace /></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-meta" data-reveal><span>03 / SELECTED WORK</span><span>THINGS I'VE BUILT & EXPLORED</span></div>
        <div className="work-heading" data-reveal><h2>Selected <em>work.</em></h2><p>A mix of practical applications, concepts and ongoing explorations. Each one taught me something worth carrying forward.</p></div>
        <div className="project-list">
          {projects.map((project) => (
            <Link href={`/projects/${project.slug}`} className="project-row" key={project.slug}>
              <span className="project-number">{project.number}</span>
              <div className="project-art" style={{ background: project.gradient }}><span>{project.monogram}</span><i /></div>
              <div className="project-info"><p className="eyebrow">{project.category} <span>/</span> {project.year}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div></div>
              <span className="project-arrow"><ArrowUpRight size={20}/></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stack-section section-pad" id="stack">
        <div className="section-meta" data-reveal><span>04 / TOOLS & TECHNOLOGIES</span><span>THE TOOLBOX IS NEVER THE GOAL</span></div>
        <div className="stack-heading" data-reveal><h2>Tools for the <em>job.</em></h2><p>I choose technology based on the problem, constraints and long-term maintenance—not just what's trending.</p></div>
        <div className="stack-layout">
          <div className="tech-list" data-reveal>
            {technologies.map((tech, index) => <button key={tech.name} className={`tech-button ${activeTech.name === tech.name ? "active" : ""}`} onClick={() => setActiveTech(tech)}><span>0{index + 1}</span>{tech.name}<ArrowUpRight size={15}/></button>)}
          </div>
          <motion.div className="tech-detail" key={activeTech.name} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <span className="eyebrow">{activeTech.category} / SELECTED TOOL</span><div className="tech-detail-mark"><Terminal size={30}/></div><h3>{activeTech.name}</h3><p>{activeTech.detail}</p><span className="tech-detail-foot">SELECT A TECHNOLOGY TO EXPLORE</span>
          </motion.div>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group) => <div className="skill-group" key={group.title} data-reveal><div><h3>{group.title}</h3><p>{group.note}</p></div><div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}
        </div>
      </section>

      <section className="journey-section section-pad" id="journey">
        <div className="section-meta" data-reveal><span>05 / THE JOURNEY</span><span>ALWAYS IN PROGRESS</span></div>
        <div className="journey-heading" data-reveal><h2>Learning by <em>building.</em></h2><p>Every project is a chance to understand a problem a little better and improve the way I work.</p></div>
        <div className="timeline">{experience.map((item, index) => <div className="timeline-row" key={`${item.title}-${index}`} data-reveal><span className="timeline-period">{item.period}</span><span className="timeline-dot"/><div><h3>{item.title}</h3><p className="timeline-org">{item.organization}</p><p className="timeline-description">{item.description}</p></div></div>)}</div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-orbit" aria-hidden="true"><span/><span/><span/></div>
        <div className="section-meta" data-reveal><span>06 / WHAT'S NEXT</span><span>HAVE A GOOD PROBLEM?</span></div>
        <div className="contact-content" data-reveal><p className="eyebrow"><span className="availability-dot"/> {profile.availability.toUpperCase()}</p><h2>Let's make<br/><em>something useful.</em></h2><a className="contact-button" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={18}/></a></div>
        <footer className="site-footer"><Link href="#" className="footer-brand">AF<span>© 2026</span></Link><div className="footer-socials">{profile.socials.map((social) => <a href={social.href} key={social.label} target="_blank" rel="noreferrer">{social.label} <ArrowUpRight size={13}/></a>)}<a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={13}/></a></div><span className="footer-note">DESIGNED & BUILT WITH INTENTION.</span></footer>
      </section>
    </main>
  );
}
