import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Sparkles, Layers3, MessageCircle, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services, projects, whatsapp } from "@/data/site";

export const metadata = { title: "Home", description: "Explore wallpapers, wall paneling, wall pictures, window blinds, wooden flooring and artificial grass by Al Irfan Interiors." };

const reasons = [
 {icon:Sparkles,title:"Thoughtful design choices",copy:"Explore finishes and styles that complement your space and personal taste."},
 {icon:Layers3,title:"A considered range",copy:"From wall finishes to flooring and window styling, discover solutions in one place."},
 {icon:ShieldCheck,title:"Personal guidance",copy:"Discuss your requirements with a team that helps you explore suitable options."}
];
export default function Home(){return <main id="main">
 <section className="hero">
  <div className="hero-image"><Image src="/images/premium/living-room.webp" alt="" fill priority sizes="100vw" className="hero-image-media"/></div><div className="hero-shade"/>
  <div className="hero-content wrap">
   <span className="eyebrow eyebrow-light">INTERIOR FINISHING & FURNISHING · ISLAMABAD</span>
   <h1>Make room for<br/><em>beautiful living.</em></h1>
   <p>Thoughtful finishes, textures and details that bring warmth, character and comfort to your home or workplace.</p>
   <div className="hero-actions">
    <Link className="btn btn-gold" href="/services">Explore our services <ArrowUpRight size={17}/></Link>
    <a className="btn btn-outline-light" href={whatsapp} target="_blank" rel="noreferrer">Book a consultation <MessageCircle size={16}/></a>
   </div>
  </div>
  <div className="hero-note"><span>AL IRFAN INTERIORS</span><span>DESIGN DETAILS THAT FEEL LIKE HOME</span></div>
  <div className="hero-scroll">SCROLL TO EXPLORE <span/></div>
 </section>

 <section className="trust-strip"><div className="wrap trust-items"><span><Check size={15}/> Residential & commercial spaces</span><i/><span><Check size={15}/> Interior finishing solutions</span><i/><span><Check size={15}/> Islamabad & Rawalpindi</span></div></section>

 <section className="section wrap">
  <SectionHeading eyebrow="WHAT WE OFFER" title="Finishing touches." accent="Lasting impressions." copy="Explore our interior furnishing solutions, selected to make every space more beautiful, personal and comfortable."/>
  <div className="services-grid">{services.map(s=><ServiceCard key={s.slug} service={s}/>)}</div>
  <div className="section-link"><Link className="text-link" href="/services">View all services <ArrowUpRight size={17}/></Link></div>
 </section>

 <section className="feature-band">
  <div className="feature-image"><Image src="/images/premium/wall-paneling.webp" alt="Warm contemporary feature wall with decorative paneling" fill sizes="(max-width: 700px) 100vw, 50vw"/></div>
  <div className="feature-copy"><span className="eyebrow eyebrow-light">THE AL IRFAN APPROACH</span><h2>Details that make<br/><em>the difference.</em></h2><p>The right wall finish, a considered window treatment or a beautiful floor can change the feel of an entire room. We bring these finishing choices together to help you shape a space that feels complete.</p><ul><li><Check size={16}/> Designs and finishes for different styles</li><li><Check size={16}/> A range of indoor and outdoor solutions</li><li><Check size={16}/> Friendly consultation around your needs</li></ul><Link className="text-link text-link-light" href="/about">More about us <ArrowUpRight size={16}/></Link></div>
 </section>

 <section className="section wrap why-section">
  <SectionHeading eyebrow="WHY AL IRFAN INTERIORS" title="A better space starts" accent="with the details." copy="A considered approach to choosing the finishes that shape how your space looks and feels."/>
  <div className="reason-grid">{reasons.map((r,i)=><article className="reason-card" key={r.title}><div className="reason-top"><r.icon size={23}/><span>0{i+1}</span></div><h3>{r.title}</h3><p>{r.copy}</p></article>)}</div>
 </section>

 <section className="project-section">
  <div className="wrap section">
   <div className="project-heading"><SectionHeading eyebrow="DESIGN INSPIRATION" title="Spaces with" accent="a point of view." copy="A glimpse of the finishes, materials and interiors that can inspire your next refresh."/><Link className="text-link" href="/projects">Explore inspiration <ArrowUpRight size={16}/></Link></div>
   <div className="project-grid">{projects.map((p,i)=><Link href="/projects" className={`project-card project-${i+1}`} key={p.title}><Image src={p.image} alt={p.title} fill sizes="(max-width: 680px) 100vw, 50vw"/><div className="project-overlay"><span>0{i+1}</span><div><h3>{p.title}</h3><p>{p.description}</p></div><ArrowUpRight/></div></Link>)}</div>
  </div>
 </section>

 <section className="cta-section"><div className="cta-inner wrap"><span className="eyebrow eyebrow-light">LET’S MAKE YOUR SPACE FEEL RIGHT</span><h2>Have a space in mind?<br/><em>Let’s talk about it.</em></h2><p>Share what you’re looking for and we’ll help you explore the possibilities.</p><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer">Start a WhatsApp conversation <ArrowUpRight size={17}/></a></div></section>
 </main>}
