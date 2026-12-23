import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";
import { hero } from "@/config/hero";
import { experience } from "@/config/experience";
const social = [{ key: "github", label: "GitHub", icon: Github }, { key: "linkedin", label: "LinkedIn", icon: Linkedin }, { key: "email", label: "Email", icon: Mail }, { key: "resume", label: "Resume", icon: FileText }];

export function Hero() {
  const incoming = experience.find((item) => item.type === "Incoming");
  return <section className="hero wrap" id="home"><div className="hero-copy">
    <p className="eyebrow"><span className="eyebrow-line" />{hero.eyebrow}</p>
    <h1>{hero.name}<span className="hero-period">.</span></h1>
    <p className="hero-headline">{hero.headline}</p>
    <p className="hero-intro">{hero.introduction}</p>
    <div className="hero-meta"><span><span className="meta-square" />{hero.education}</span>{incoming && <span><span className="meta-square" />{hero.achievement}</span>}</div>
    <div className="hero-actions"><a className="button button-light" href="#projects">Explore my work <ArrowDown size={16} /></a><a className="button button-dark" href="#contact">Get in touch <ArrowUpRight size={16} /></a></div>
    <div className="hero-socials">{social.map(({ key, label, icon: Icon }) => <a href={hero.links[key]} key={key} title={`${label} link can be updated in hero.js`} aria-label={label}><Icon size={17} /> <span>{label}</span></a>)}</div>
  </div><div className="hero-aside"><span className="aside-top">PORTFOLIO / 2026</span><div className="hero-art" aria-hidden="true"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-ring ring-three" /><span className="art-core">RR</span><span className="art-label art-label-one">BUILD / ITERATE</span><span className="art-label art-label-two">SYSTEMS THINKING</span><span className="art-coord">22°31&apos; N<br />75°55&apos; E</span></div><span className="aside-bottom">SOFTWARE · SYSTEMS · AI</span></div>
  <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-rule" /></div></section>;
}
