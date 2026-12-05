import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { services, whatsapp } from "@/data/site";
export default function Footer(){return <footer className="footer"><div className="footer-main wrap">
 <div className="footer-about"><Link className="brand brand-light" href="/"><span className="brand-mark">AI</span><span><b>AL IRFAN</b><small>INTERIORS</small></span></Link><p>Thoughtful interior finishing and furnishing solutions for spaces that feel beautiful, comfortable and distinctly yours.</p><a className="footer-social" href="https://www.tiktok.com/@alirfaninterior" target="_blank" rel="noreferrer">Follow our work <ArrowUpRight size={15}/></a></div>
 <div><h4>Explore</h4><div className="footer-links"><Link href="/">Home</Link><Link href="/about">About us</Link><Link href="/services">Our services</Link><Link href="/projects">Our projects</Link><Link href="/contact">Contact</Link></div></div>
 <div><h4>Our services</h4><div className="footer-links">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div></div>
 <div><h4>Get in touch</h4><div className="footer-contact"><p><MapPin size={16}/> Islamabad & Rawalpindi, Pakistan</p><a href={whatsapp}><Phone size={16}/> 0333 9118712</a><a href={whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={15}/></a></div></div>
 </div><div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Al Irfan Interiors. All rights reserved.</span><span>Interior details. Thoughtfully considered.</span></div></footer>}
