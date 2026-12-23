"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar"><div className="nav-inner wrap">
    <a className="brand" href="#home" aria-label={`${site.name}, home`}><span className="brand-mark">{site.monogram}</span><span>{site.name}</span></a>
    <nav className={`nav-links ${open ? "nav-open" : ""}`} aria-label="Main navigation">
      {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
    </nav>
    <div className="nav-status"><span className="status-dot" />{site.status}<ArrowUpRight size={14} /></div>
    <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>;
}
