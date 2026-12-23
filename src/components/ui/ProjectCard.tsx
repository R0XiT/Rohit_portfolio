import { ArrowUpRight, Github, MoveUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="project-card reveal" style={{ animationDelay: `${index * 90}ms` }}>
    <div className="project-visual"><div className={`visual-grid visual-${index + 1}`}><span className="visual-orbit" /><span className="visual-center">{String(index + 1).padStart(2, "0")}</span><span className="visual-caption">{project.category}</span></div><span className="project-number">PROJECT / {String(index + 1).padStart(2, "0")}</span></div>
    <div className="project-body"><div className="project-title-row"><div><p className="project-category">{project.category}</p><h3>{project.name}{project.subtitle ? <span className="project-subtitle"> — {project.subtitle}</span> : null}</h3></div><MoveUpRight className="project-arrow" size={20} /></div>
      <p className="project-description">{project.description}</p>
      <div className="tags">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
      <div className="project-links">{project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> Source <ArrowUpRight size={13} /></a> : <span className="link-placeholder"><Github size={15} /> Source link pending</span>}{project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">Live preview <ArrowUpRight size={13} /></a> : null}</div>
    </div>
  </article>;
}
