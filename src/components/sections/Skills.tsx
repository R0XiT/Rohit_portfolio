import { ArrowUpRight } from "lucide-react";
import { skills } from "@/config/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
export function Skills() { return <section className="section wrap" id="skills"><SectionHeading index="03 / TOOLKIT" title="Technical Skills" description="Technologies and tools I work with." /><div className="skill-grid">{skills.map((group, index) => <article className="skill-group reveal" key={group.category} style={{ animationDelay: `${index * 70}ms` }}><div className="skill-group-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div><h3>{group.category}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}</div></section>; }
