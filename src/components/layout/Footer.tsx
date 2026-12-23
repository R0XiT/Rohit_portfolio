import { ArrowUp, Github, Linkedin } from "lucide-react";
import { contact } from "@/config/contact";
import { site } from "@/config/site";

export function Footer() {
  const github = contact.links.find((link) => link.label === "GitHub");
  const linkedin = contact.links.find((link) => link.label === "LinkedIn");
  return <footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} {site.name}</span><span className="footer-note">Designed with intention. Built to keep learning.</span><div className="footer-links">{github && <a href={github.href} aria-label="GitHub" title={github.placeholder ? "Add GitHub URL in contact.js" : "GitHub"}><Github size={17} /></a>}{linkedin && <a href={linkedin.href} aria-label="LinkedIn" title={linkedin.placeholder ? "Add LinkedIn URL in contact.js" : "LinkedIn"}><Linkedin size={17} /></a>}<a href="#home" aria-label="Back to top"><ArrowUp size={17} /></a></div></div></footer>;
}
