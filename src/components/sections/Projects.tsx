import { projects } from "@/config/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
export function Projects() { return <section className="section wrap" id="projects"><SectionHeading index="01 / WORK" title="Selected Projects" description="A collection of things I've built, experimented with, and learned from." /><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div></section>; }
