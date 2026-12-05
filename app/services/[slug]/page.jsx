import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { services, whatsapp } from "@/data/site";

export function generateStaticParams(){return services.map(s=>({slug:s.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const s=services.find(x=>x.slug===slug);return {title:s?.title||"Service",description:s?.detail||"Explore interior furnishing solutions by Al Irfan Interiors."};}

export default async function ServiceDetail({params}){
 const {slug}=await params;const s=services.find(x=>x.slug===slug);if(!s)notFound();
 return <main id="main">
  <section className="detail-hero">
   <div className="detail-hero-photo" style={{backgroundImage:`url("${s.image}")`}}/><div className="detail-hero-shade"/>
   <div className="wrap detail-hero-content">
    <Link href="/services" className="back-link"><ArrowLeft size={16}/> All services</Link>
    <span className="eyebrow eyebrow-light">{s.category} / {s.number}</span><h1>{s.heading}<em>.</em></h1>
    <p>{s.detail}</p><a className="btn btn-gold" href={whatsapp} target="_blank" rel="noreferrer">Enquire about {s.title} <ArrowUpRight size={17}/></a>
   </div>
  </section>
  <section className="section wrap service-detail-layout">
   <div className="detail-intro"><span className="eyebrow">A CLOSER LOOK</span><h2>Bring your ideas <em>to life.</em></h2><p>Every space is different. Browse the inspiration below, then get in touch to talk through the styles and finishes you have in mind.</p><ul className="detail-checks"><li><Check size={16}/> Explore styles and finishes</li><li><Check size={16}/> Discuss your space and requirements</li><li><Check size={16}/> Find a look that feels right for you</li></ul><a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">Ask us about this service <ArrowUpRight size={16}/></a></div>
   <div className="gallery-grid">{s.gallery.map((img,i)=><div className={`gallery-item gallery-item-${i+1}`} key={img}><Image src={img} alt={`${s.title} interior inspiration ${i+1}`} fill sizes="(max-width: 680px) 100vw, 40vw"/><span>{String(i+1).padStart(2,"0")}</span></div>)}</div>
  </section>
  <section className="cta-strip"><div className="wrap"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s talk about your <em>{s.title.toLowerCase()}.</em></h2></div><a className="btn btn-dark" href={whatsapp} target="_blank" rel="noreferrer">Contact us <ArrowUpRight size={17}/></a></div></section>
 </main>;
}
