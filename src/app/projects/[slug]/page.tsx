import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-detail-page">
      <nav className="detail-nav"><Link href="/"><ArrowLeft size={16} /> Back to portfolio</Link><span>PROJECT / {project.number}</span></nav>
      <section className="detail-hero">
        <p className="eyebrow">{project.category} · {project.year}</p>
        <h1>{project.title}</h1>
        <p className="detail-lede">{project.description}</p>
        <div className="detail-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="detail-art" style={{ background: project.gradient }}><span>{project.monogram}</span></div>
      </section>
      <section className="detail-copy">
        <div><p className="eyebrow">OVERVIEW</p><h2>Designed to solve a real problem.</h2></div>
        <div><p>{project.overview}</p><p>{project.challenge}</p><p>{project.approach}</p></div>
      </section>
      <footer className="detail-footer"><span>ABBAS FARES · SOFTWARE ENGINEER</span><Link href="/">Explore more work <ArrowUpRight size={16}/></Link></footer>
    </main>
  );
}
