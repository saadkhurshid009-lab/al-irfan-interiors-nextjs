import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  Layers3,
  MessageCircle,
  ShieldCheck,
  MapPin,
  User,
  Phone,
  Compass,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import FaqSection from "@/components/FaqSection";
import WhatsAppLink from "@/components/WhatsAppLink";
import JsonLd from "@/components/JsonLd";
import {
  businessInfo,
  homeFaqs,
  projects,
  services,
} from "@/data/site";
import { blogPosts } from "@/data/blog";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Al Irfan Interiors | Wallpapers, Wall Paneling, Blinds & Flooring in Islamabad",
  description:
    "Explore quality wallpapers, wall paneling, window blinds, wooden flooring, wall pictures, and artificial grass at Al Irfan Interiors, G-13/2 Islamabad near Tallal Chowk. Serving Islamabad and Rawalpindi.",
  path: "/",
  keywords: [
    "Al Irfan Interiors",
    "interior furnishing Islamabad",
    "wallpapers in Islamabad",
    "wall paneling Islamabad",
    "window blinds Islamabad",
    "wooden flooring Islamabad",
    "artificial grass Islamabad",
    "interior decor Rawalpindi",
  ],
});

const reasons = [
  {
    icon: Sparkles,
    title: "Curated Interior Styles",
    copy: "Explore modern, classic, and textured finishes selected to complement residential and commercial interiors.",
  },
  {
    icon: Layers3,
    title: "Complete Finishing Range",
    copy: "Discover wallpapers, wall paneling, wall pictures, window blinds, wooden flooring, and artificial grass in one shop.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Personal Guidance",
    copy: "Speak directly with Irfan Ul Haq and our team on WhatsApp or in-store for honest advice and clear quotations.",
  },
];

export default function Home() {
  const featuredProjects = [
    projects[0],
    projects[2],
    projects[4],
    projects[6],
  ];
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <main id="main">
      <JsonLd data={buildFaqSchema(homeFaqs)} />

      <section className="hero">
        <div className="hero-image">
          <Image
            src="/images/premium/living-room.webp"
            alt="Contemporary living room interior styled with warm textures and refined wall finishes"
            fill
            priority
            sizes="100vw"
            className="hero-image-media"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <span className="eyebrow eyebrow-light">
            INTERIOR FURNISHING · G-13/2 ISLAMABAD &amp; RAWALPINDI
          </span>
          <h1>
            Transform Your Space with <br />
            <em>Al Irfan Interiors</em>
          </h1>
          <p>
            Explore quality wallpapers, wall paneling, window blinds, wooden
            flooring, wall pictures and artificial grass. Visit our shop near
            Tallal Chowk, G-13/2 Islamabad, or contact us for enquiries in
            Islamabad and Rawalpindi.
          </p>
          <div className="hero-actions">
            <WhatsAppLink
              className="btn btn-gold"
              label="home-hero-whatsapp"
              message="Hello Al Irfan Interiors, I would like to enquire about your interior furnishing designs and pricing."
            >
              WhatsApp for Enquiry <MessageCircle size={17} />
            </WhatsAppLink>
            <Link className="btn btn-outline-light" href="/services">
              Explore Our Services <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-note">
          <span>AL IRFAN INTERIORS · G-13/2, ISLAMABAD</span>
          <span>SERVING ISLAMABAD &amp; RAWALPINDI</span>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          SCROLL TO EXPLORE <span />
        </div>
      </section>

      <section className="trust-strip" aria-label="Business highlights">
        <div className="wrap trust-items">
          <span>
            <Check size={15} aria-hidden="true" /> Shop near Tallal Chowk,
            G-13/2 Islamabad
          </span>
          <i aria-hidden="true" />
          <span>
            <Check size={15} aria-hidden="true" /> Serving Islamabad &amp;
            Rawalpindi
          </span>
          <i aria-hidden="true" />
          <span>
            <Check size={15} aria-hidden="true" /> Direct WhatsApp Quotations
          </span>
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading
          eyebrow="OUR INTERIOR SERVICES"
          title="Finishing touches."
          accent="Lasting impressions."
          copy="Explore our six interior and outdoor furnishing categories for homes, apartments, and offices across Islamabad and Rawalpindi."
        />
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="section-link">
          <Link className="text-link" href="/services">
            Explore all interior services <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <section className="feature-band">
        <div className="feature-image">
          <Image
            src="/images/premium/wall-paneling.webp"
            alt="Warm contemporary feature wall with fluted wooden wall paneling"
            fill
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        </div>
        <div className="feature-copy">
          <span className="eyebrow eyebrow-light">THE AL IRFAN APPROACH</span>
          <h2>
            Details that make
            <br />
            <em>the difference.</em>
          </h2>
          <p>
            The right wallpaper, structured wall paneling, tailored window
            blinds, or warm wooden flooring can transform how a room feels every
            day. We bring these finishing solutions together so you can compare
            options with confidence.
          </p>
          <ul>
            <li>
              <Check size={16} aria-hidden="true" /> Designs for bedrooms,
              living rooms, TV walls, and offices
            </li>
            <li>
              <Check size={16} aria-hidden="true" /> Indoor finishes plus
              artificial grass for lawns, balconies, and rooftops
            </li>
            <li>
              <Check size={16} aria-hidden="true" /> Clear quotation-based
              enquiries via WhatsApp or shop visit
            </li>
          </ul>
          <Link className="text-link text-link-light" href="/about">
            Learn more about Al Irfan Interiors <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section wrap why-section">
        <SectionHeading
          eyebrow="WHY CHOOSE AL IRFAN INTERIORS"
          title="A better space starts"
          accent="with the details."
          copy="A practical, customer-focused approach to choosing interior finishes that match your room, style, and budget."
        />
        <div className="reason-grid">
          {reasons.map((reason, index) => (
            <article className="reason-card" key={reason.title}>
              <div className="reason-top">
                <reason.icon size={23} aria-hidden="true" />
                <span>0{index + 1}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shop-band">
        <div className="wrap shop-grid">
          <div>
            <span className="eyebrow">VISIT OUR SHOP IN ISLAMABAD</span>
            <h2>
              Local service in <em>Islamabad &amp; Rawalpindi.</em>
            </h2>
            <p>
              Al Irfan Interiors operates from our physical shop in{" "}
              <strong>{businessInfo.locationFull}</strong>. Visit us to explore
              design options in person or reach out on WhatsApp to enquire about
              designs, availability, pricing, installation, and appointments.
            </p>
            <div className="shop-actions">
              <WhatsAppLink
                className="btn btn-dark"
                label="home-shop-whatsapp"
                message="Hello Al Irfan Interiors, I would like to enquire about visiting your G-13/2 Islamabad shop or getting a quote."
              >
                Message on WhatsApp <MessageCircle size={16} />
              </WhatsAppLink>
              <Link className="btn btn-outline-dark" href="/contact">
                Shop Location &amp; Contact <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="shop-facts">
            <div className="shop-fact-card">
              <MapPin size={22} aria-hidden="true" />
              <h3>Physical Shop</h3>
              <p>{businessInfo.locationFull}</p>
            </div>
            <div className="shop-fact-card">
              <User size={22} aria-hidden="true" />
              <h3>Shop Owner</h3>
              <p>{businessInfo.owner}</p>
            </div>
            <div className="shop-fact-card">
              <Compass size={22} aria-hidden="true" />
              <h3>Service Areas</h3>
              <p>Residential &amp; commercial enquiries across Islamabad and Rawalpindi.</p>
            </div>
            <div className="shop-fact-card">
              <Phone size={22} aria-hidden="true" />
              <h3>Direct Enquiries</h3>
              <p>
                Call or WhatsApp{" "}
                <a href={businessInfo.phoneHref}>{businessInfo.phoneDisplay}</a>{" "}
                for quotations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="project-heading">
          <SectionHeading
            center={false}
            eyebrow="DESIGN INSPIRATION"
            title="Spaces with"
            accent="a point of view."
            copy="Explore interior design inspiration across living rooms, bedrooms, TV walls, and dining areas."
          />
          <Link className="text-link" href="/projects">
            View full inspiration gallery <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <Link
              href="/projects"
              className={`project-card project-${index + 1}`}
              key={project.id}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 720px) 100vw, 50vw"
              />
              <div className="project-overlay">
                <span>0{index + 1}</span>
                <div>
                  <h3>{project.category}</h3>
                  <p>{project.description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="soft-section">
        <div className="wrap section">
          <div className="project-heading">
            <SectionHeading
              center={false}
              eyebrow="INTERIOR DESIGN IDEAS"
              title="Practical guides for"
              accent="modern spaces."
              copy="Helpful tips on choosing wallpapers, wall paneling, window blinds, wooden flooring, and artificial grass."
            />
            <Link className="text-link" href="/blog">
              Read all design guides <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="blog-grid">
            {latestPosts.map((post) => (
              <Link
                href={`/blog/${post.slug}`}
                className="blog-card"
                key={post.slug}
              >
                <div className="blog-card-image">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 33vw"
                  />
                </div>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{post.category}</span>
                    <span>&middot;</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="card-discover">
                    Read Guide <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Questions about"
        accent="our services."
        copy="Quick answers about our G-13/2 Islamabad shop, service areas, and how to request a WhatsApp quotation."
        faqs={homeFaqs}
      />

      <section className="cta-section">
        <div className="cta-inner wrap">
          <span className="eyebrow eyebrow-light">
            GET A QUOTATION ON WHATSAPP
          </span>
          <h2>
            Have a room or project in mind?
            <br />
            <em>Let&rsquo;s talk about it.</em>
          </h2>
          <p>
            Share your requirements, preferred style, or approximate
            measurements with Al Irfan Interiors for personalised options and
            quotations in Islamabad and Rawalpindi.
          </p>
          <div className="cta-actions">
            <WhatsAppLink
              className="btn btn-gold"
              label="home-bottom-cta"
              message="Hello Al Irfan Interiors, I have a space in mind and would like to enquire about designs and pricing."
            >
              Start a WhatsApp Conversation <MessageCircle size={17} />
            </WhatsAppLink>
            <Link className="btn btn-outline-light" href="/contact">
              Contact &amp; Shop Details <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
