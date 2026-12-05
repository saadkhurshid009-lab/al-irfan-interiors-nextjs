"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { whatsapp } from "@/data/site";

const links = [["Home","/"],["About","/about"],["Services","/services"],["Projects","/projects"],["Contact","/contact"]];

export default function Header(){
 const [open,setOpen]=useState(false);
 const pathname=usePathname();
 return <header className="header">
  <a className="skip-link" href="#main">Skip to content</a>
  <div className="nav-wrap">
   <Link className="brand" href="/" onClick={()=>setOpen(false)} aria-label="Al Irfan Interiors home">
    <span className="brand-mark">AI</span><span><b>AL IRFAN</b><small>INTERIORS</small></span>
   </Link>
   <nav className={open?"nav-links open":"nav-links"} aria-label="Main navigation">
    {links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={pathname===href?"page":undefined} className={pathname===href?"active":""}>{label}</Link>)}
   </nav>
   <a className="nav-cta" href={whatsapp} target="_blank" rel="noreferrer">Book a consultation <ArrowUpRight size={16}/></a>
   <button className="menu-btn" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
 </header>;
}
